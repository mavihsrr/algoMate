import os
import re
import json
from together import Together
from dotenv import load_dotenv
import time
from ast_analyzer import analyze_code_structure

load_dotenv()

# Get API key from environment
TOGETHER_API_KEY = os.getenv("TOGETHER_API_KEY")

# Initialize Together client with explicit API key
if TOGETHER_API_KEY:
    client = Together(api_key=TOGETHER_API_KEY)
else:
    # Fallback - this will look for TOGETHER_API_KEY in environment again
    # or raise an error if not found
    raise ValueError("TOGETHER_API_KEY not found in environment variables. Please add it to your .env file.")

# Simple in-memory cache
# In a production environment, you might use Redis or another persistent cache
CACHE = {}
CACHE_EXPIRATION = 600  # Cache entries expire after 10 minutes

def get_cached_response(key):
    """Check cache for a valid (non-expired) response."""
    if key in CACHE:
        entry = CACHE[key]
        if time.time() - entry['timestamp'] < CACHE_EXPIRATION:
            print(f"Returning cached response for key: {key}")
            return entry['response']
    return None

def set_cached_response(key, response):
    """Store a response in the cache with a timestamp."""
    print(f"Caching response for key: {key}")
    CACHE[key] = {
        'response': response,
        'timestamp': time.time()
    }

def validate_code(code, problem_id):
    """
    Validate if the code is a proper solution attempt that can be analyzed
    Returns: (is_valid, error_message)
    """
    # Check for empty code
    if not code or code.strip() == "":
        return False, "No code provided for analysis"
    
    # Check if code is too short to be meaningful
    if len(code.strip()) < 20:  # Increased from 10 to better detect incomplete solutions
        return False, "Code too short for meaningful analysis"
    
    # Check for placeholder comments like "// Your solution here"
    # Only look for very specific placeholder patterns, not all comments
    placeholder_patterns = [
        r"//\s*your\s+solution\s+here",
        r"#\s*your\s+solution\s+here",
        r"/\*\s*your\s+solution\s+here\s*\*/",
        r"//\s*todo",
        r"#\s*todo",
        r"//\s*to\s+do",
        r"#\s*to\s+do",
        r"//\s*implement\s+me",
        r"#\s*implement\s+me"
    ]
    
    # Only flag if it's clearly a template placeholder, not regular comments
    for pattern in placeholder_patterns:
        if re.search(pattern, code.lower()):
            # Check if there's actual code besides the placeholder
            # Remove the placeholder and see if there's still meaningful code left
            cleaned_code = re.sub(pattern, "", code.lower())
            significant_lines = [line for line in cleaned_code.split('\n') if line.strip() and not line.strip().startswith('//') and not line.strip().startswith('/*')]
            if len(significant_lines) < 3:  # If very little code beyond the placeholder
                return False, "Code appears to be a template with placeholder comments. Please implement your solution."
    
    # All validation passed
    return True, ""

def analyze_code(problem_id, code, problem_description=""):
    """
    Analyze code using AST parsing + Meta Llama 3.3 70B Instruct Turbo Free via Together API
    """
    # Create a unique key for the cache
    cache_key = f"{problem_id}:{hash(code)}"
    
    # Check cache first
    cached_result = get_cached_response(cache_key)
    if cached_result:
        return cached_result

    # Skip validation for now - we'll analyze any code that's provided
    # Just check for completely empty input
    if not code or code.strip() == "":
        return {
            "complexity": "Cannot analyze",
            "style": "Empty code", 
            "suggestion": "Please provide some code to analyze",
            "nextProblem": "Two Sum",
            "detailed_analysis": "The submitted code is empty. Please write some code for analysis.",
            "error": "Empty code input",
            "ai_generated": False,
            "ast_metrics": None
        }
    
    # Step 1: Perform AST analysis
    print(f"🌳 Performing AST analysis for problem: {problem_id}")
    ast_metrics = analyze_code_structure(code)
    print(f"📊 AST Metrics: {ast_metrics}")
    
    # Step 2: Create enhanced prompt with AST insights
    ast_summary = f"""
AST Analysis Results:
- Language: {ast_metrics.get('detected_language', 'unknown')}
- Lines of Code: {ast_metrics.get('lines_of_code', 0)}
- Functions: {ast_metrics.get('functions_count', 0)} ({', '.join(ast_metrics.get('function_names', []))})
- Classes: {ast_metrics.get('classes_count', 0)}
- Loops: {ast_metrics.get('loops_count', 0)} (Control structures: {', '.join(ast_metrics.get('control_structures', []))})
- Conditions: {ast_metrics.get('conditions_count', 0)}
- Variables: {ast_metrics.get('variables_count', 0)}
- Complexity Score: {ast_metrics.get('complexity_score', 1)}
- Estimated Time Complexity: {ast_metrics.get('estimated_time_complexity', 'O(n)')}
- Estimated Space Complexity: {ast_metrics.get('estimated_space_complexity', 'O(1)')}
- Syntax Errors: {ast_metrics.get('syntax_errors', [])}
"""

    prompt = f"""You are an expert software engineer and coding mentor. Analyze the following code solution for the LeetCode problem "{problem_id}".

Problem Description: {problem_description}

Code to analyze:
```
{code}
```

{ast_summary}

Based on the AST analysis above and the actual code implementation, provide a detailed technical analysis in valid JSON format with exactly these fields:
{{
  "complexity": "Refined time complexity based on AST analysis and actual implementation",
  "space_complexity": "Refined space complexity based on AST analysis and actual implementation", 
  "style": "Coding approach/pattern identified from AST structure (e.g., Brute Force, Hash Map, Two Pointers, Dynamic Programming, etc.)",
  "correctness": "Yes/No/Partial - determine if the solution correctly solves the problem based on AST structure and logic",
  "suggestion": "Specific optimization suggestion based on AST metrics and code structure analysis",
  "detailed_analysis": "Comprehensive analysis combining AST insights with algorithmic assessment - reference specific AST metrics like function count, loop nesting, variable usage patterns",
  "code_quality": "Assessment based on AST metrics: function organization, variable naming, code structure complexity",
  "edge_cases": "Edge cases analysis based on conditional statements and error handling found in AST",
  "nextProblem": "Recommended next problem based on the algorithmic patterns and complexity identified in AST analysis",
  "ast_insights": "Key insights from the AST analysis that influenced this review"
}}

Requirements:
- Use the AST analysis to validate your complexity assessment
- Reference specific AST metrics (function count, loop structures, etc.) in your analysis
- Cross-validate the estimated complexity from AST with your algorithmic analysis
- Identify code patterns based on the control structures found in AST
- Make suggestions that consider the structural complexity score from AST
- Respond ONLY with valid JSON, no additional text

JSON Response:"""

    try:
        print(f"Calling Together AI API for problem: {problem_id}")
        response = client.chat.completions.create(
            model="lgai/exaone-3-5-32b-instruct",
            messages=[
                {
                    "role": "system", 
                    "content": "You are an expert code reviewer. Always respond with valid JSON only."
                },
                {
                    "role": "user", 
                    "content": prompt
                }
            ],
            max_tokens=1000,
            temperature=0.3
        )
        
        content = response.choices[0].message.content.strip()
        print(f"AI Response: {content[:200]}...")
        
        # Try to extract and parse JSON from the response
        import json
        
        # Find JSON boundaries
        start = content.find('{')
        end = content.rfind('}') + 1
        
        if start >= 0 and end > start:
            json_str = content[start:end]
            try:
                # Parse JSON response
                result = json.loads(json_str)
                
                # Validate required fields
                required_fields = ["complexity", "style", "suggestion", "nextProblem", "detailed_analysis"]
                for field in required_fields:
                    if field not in result:
                        result[field] = "Not provided by AI"
                
                # Add new fields if they exist
                result["space_complexity"] = result.get("space_complexity", "O(1)")
                result["correctness"] = result.get("correctness", "Unverified")
                result["code_quality"] = result.get("code_quality", "")
                result["edge_cases"] = result.get("edge_cases", "")
                result["ast_insights"] = result.get("ast_insights", "AST analysis provided structural insights")
                
                # Use detailed_analysis for full_analysis
                result["full_analysis"] = result.get("detailed_analysis", "Detailed analysis is available in the tabs provided.")
                result["ai_generated"] = True
                
                # Include AST metrics in the response
                result["ast_metrics"] = ast_metrics
                
                print(f"Successfully parsed AI analysis with AST: {result}")
                set_cached_response(cache_key, result)  # Cache the successful response
                return result
                
            except json.JSONDecodeError as json_error:
                print(f"JSON parsing error: {json_error}")
                print(f"Raw response: {content}")
                
                # Fallback: use AST metrics + try to extract from text
                return {
                    "complexity": ast_metrics.get('estimated_time_complexity', extract_complexity(content)),
                    "space_complexity": ast_metrics.get('estimated_space_complexity', 'O(1)'),
                    "style": f"AST: {ast_metrics.get('control_structures', [])} | " + extract_style(content),
                    "suggestion": content[:300] + "..." if len(content) > 300 else content,
                    "nextProblem": extract_next_problem(content),
                    "detailed_analysis": f"AST found {ast_metrics.get('functions_count', 0)} functions, {ast_metrics.get('loops_count', 0)} loops",
                    "full_analysis": content,
                    "code_quality": f"AST: {ast_metrics.get('lines_of_code', 0)} LOC, complexity score {ast_metrics.get('complexity_score', 0)}",
                    "edge_cases": f"AST detected {ast_metrics.get('conditions_count', 0)} conditional branches",
                    "correctness": "Partial - AST + text analysis",
                    "ast_metrics": ast_metrics,
                    "ai_generated": True,
                    "parsing_error": str(json_error)
                }
        else:
            print("No JSON structure found in response")
            return {
                "complexity": ast_metrics.get('estimated_time_complexity', extract_complexity(content)),
                "space_complexity": ast_metrics.get('estimated_space_complexity', 'O(1)'),
                "style": f"AST: {', '.join(ast_metrics.get('control_structures', []))} | " + extract_style(content), 
                "suggestion": content[:300] + "..." if len(content) > 300 else content,
                "nextProblem": extract_next_problem(content),
                "detailed_analysis": f"AST Analysis: {ast_metrics.get('detected_language', 'unknown')} code with {ast_metrics.get('functions_count', 0)} functions",
                "full_analysis": content,
                "code_quality": f"Structural analysis: {ast_metrics.get('lines_of_code', 0)} lines, {ast_metrics.get('variables_count', 0)} variables",
                "edge_cases": f"Control flow: {ast_metrics.get('conditions_count', 0)} conditions found",
                "correctness": "Partial - structure-based analysis",
                "ast_metrics": ast_metrics,
                "ai_generated": True,
                "error": "No JSON structure in response"
            }
            
    except Exception as e:
        print(f"Error calling Together API: {e}")
        
        # Even if API fails, provide AST-based analysis
        try:
            ast_metrics = analyze_code_structure(code)
            return {
                "complexity": ast_metrics.get('estimated_time_complexity', 'O(n)'),
                "space_complexity": ast_metrics.get('estimated_space_complexity', 'O(1)'),
                "style": f"AST Analysis: {', '.join(ast_metrics.get('control_structures', []))}",
                "suggestion": f"API failed, but AST shows {ast_metrics.get('complexity_score', 0)} complexity score - consider optimization",
                "nextProblem": "Two Sum",
                "detailed_analysis": f"Structural analysis: {ast_metrics.get('detected_language', 'unknown')} with {ast_metrics.get('functions_count', 0)} functions",
                "full_analysis": f"AST analysis provided due to API failure. Code structure: {ast_metrics.get('lines_of_code', 0)} lines",
                "code_quality": f"Code structure: {ast_metrics.get('functions_count', 0)} functions, {ast_metrics.get('variables_count', 0)} variables",
                "edge_cases": f"Found {ast_metrics.get('conditions_count', 0)} conditional statements for edge case handling",
                "correctness": "Structure-only analysis",
                "ast_metrics": ast_metrics,
                "error": str(e),
                "ai_generated": False
            }
        except:
            return {
                "complexity": "Error analyzing code",
                "style": "Error",
                "suggestion": f"API Error: {str(e)}. Please check your Together API key and internet connection.",
                "nextProblem": "Two Sum",
                "error": str(e),
                "ai_generated": False,
                "ast_metrics": None
            }

def extract_complexity(text):
    """Extract time complexity from text"""
    import re
    
    # Look for O(...) patterns
    pattern = r'O\([^)]+\)'
    matches = re.findall(pattern, text)
    
    if matches:
        return matches[0]
    
    # Check for specific complexity terms
    complexity_terms = {
        "quadratic": "O(n²)",
        "linear": "O(n)",
        "constant": "O(1)",
        "logarithmic": "O(log n)",
        "linearithmic": "O(n log n)",
        "cubic": "O(n³)",
        "exponential": "O(2^n)"
    }
    
    for term, notation in complexity_terms.items():
        if term in text.lower():
            return notation
    
    # Default based on code patterns
    if "nested loop" in text.lower() or "for each" in text.lower() and "for each" in text.lower().split("for each")[1]:
        return "O(n²)"
    elif "loop" in text.lower() or "iterate" in text.lower():
        return "O(n)"
    
    return "O(n)"  # Default fallback

def extract_style(text):
    """Extract coding style/approach from text with more nuance"""
    text_lower = text.lower()
    
    # Dictionary of patterns and their corresponding styles
    style_patterns = [
        # Approaches
        (["brute force", "exhaustive", "check all"], "Brute Force"),
        (["hash", "map", "dictionary", "lookup table", "object"], "Hash Map"),
        (["two pointer", "two-pointer", "start and end", "left and right"], "Two Pointers"),
        (["dynamic programming", "dp", "memoization", "subproblem", "bottom-up", "top-down"], "Dynamic Programming"),
        (["greedy", "optimal choice", "locally optimal"], "Greedy"),
        (["binary search", "halving", "log n", "middle element"], "Binary Search"),
        (["divide and conquer", "merge", "partition"], "Divide and Conquer"),
        (["bfs", "breadth first", "queue", "level order"], "Breadth-First Search"),
        (["dfs", "depth first", "stack", "recursion", "backtracking"], "Depth-First Search"),
        (["sliding window", "window", "subarray", "substring"], "Sliding Window"),
        (["trie", "prefix tree"], "Trie"),
        (["union find", "disjoint set"], "Union Find"),
        
        # Code quality assessments
        (["elegant", "clean", "readable", "well-structured"], "Clean Code"),
        (["concise", "efficient", "optimized"], "Optimized"),
        (["recursive", "recursion"], "Recursive")
    ]
    
    # Check each pattern
    for patterns, style in style_patterns:
        for pattern in patterns:
            if pattern in text_lower:
                return style
    
    # Check for incomplete solution
    if "incomplete" in text_lower or "missing" in text_lower or "unfinished" in text_lower:
        return "Incomplete Solution"
    
    # Default fallback based on common code structures
    if "for" in text_lower and "for" in text_lower.split("for", 1)[1]:
        return "Nested Loops"
    elif "for" in text_lower or "while" in text_lower:
        return "Iterative"
    
    return "General Implementation"

def extract_next_problem(text):
    """Extract recommended next problem from text with more problem awareness"""
    
    # Dictionary mapping common problem types to next steps
    problem_progressions = {
        "two sum": ["3Sum", "4Sum", "Two Sum II", "Subarray Sum Equals K"],
        "hash map": ["Group Anagrams", "Valid Anagram", "Longest Substring Without Repeating Characters"],
        "array": ["Container With Most Water", "Product of Array Except Self", "Maximum Subarray"],
        "string": ["Longest Palindromic Substring", "Valid Parentheses", "String to Integer (atoi)"],
        "linked list": ["Merge Two Sorted Lists", "Reverse Linked List", "Linked List Cycle"],
        "tree": ["Maximum Depth of Binary Tree", "Same Tree", "Invert Binary Tree"],
        "dynamic programming": ["Climbing Stairs", "Coin Change", "Longest Increasing Subsequence"],
        "graph": ["Number of Islands", "Course Schedule", "Clone Graph"],
        "binary search": ["Search in Rotated Sorted Array", "Find First and Last Position", "Search a 2D Matrix"],
        "recursion": ["Merge k Sorted Lists", "Generate Parentheses", "Permutations"],
        "greedy": ["Jump Game", "Minimum Number of Arrows to Burst Balloons", "Task Scheduler"]
    }
    
    text_lower = text.lower()
    
    # First try to find explicit recommendations
    explicit_mentions = [
        "next problem", "try next", "recommended problem", 
        "recommend trying", "should attempt", "next challenge"
    ]
    
    for mention in explicit_mentions:
        if mention in text_lower:
            # Find the sentence containing the recommendation
            sentences = text.split('.')
            for sentence in sentences:
                if mention in sentence.lower():
                    # Extract problem name if it matches known LeetCode problems
                    common_problems = [
                        "Two Sum", "3Sum", "Valid Parentheses", "Merge Two Sorted Lists",
                        "Maximum Subarray", "Climbing Stairs", "Binary Tree Inorder Traversal",
                        "Same Tree", "Symmetric Tree", "Maximum Depth of Binary Tree",
                        "Convert Sorted Array to Binary Search Tree", "Pascal's Triangle",
                        "Best Time to Buy and Sell Stock", "Valid Palindrome", "Single Number",
                        "Linked List Cycle", "Min Stack", "Intersection of Two Linked Lists",
                        "Majority Element", "House Robber", "Reverse Linked List", "Contains Duplicate",
                        "Invert Binary Tree", "Palindrome Linked List", "Move Zeroes", "Fizz Buzz"
                    ]
                    for problem in common_problems:
                        if problem.lower() in sentence.lower():
                            return problem
    
    # If no explicit mention, determine based on identified approach
    for approach, problems in problem_progressions.items():
        if approach in text_lower:
            return problems[0]  # Return the first problem in the progression
    
    # Default recommendations
    return "3Sum"  # A slightly more challenging follow-up to Two Sum
