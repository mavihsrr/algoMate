import os
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import json
from typing import Dict, Any, Optional
from together_api import client
from .models import validate_lesson_spec

class LessonGenerator:
    def __init__(self):
        # Ensure Together API client is initialized
        self.model = "lgai/exaone-3-5-32b-instruct"
    
    def generate_lesson_spec(
        self, 
        problem_id: str, 
        problem_title: str, 
        problem_description: str,
        code: str, 
        language: str,
        detected_gaps: str
    ) -> Dict[str, Any]:
        """Generate a lesson spec for the given problem and code"""
        
        system_prompt = """You are a senior DSA instructor. Produce a concise mini-lesson tailored to a student's code mistakes.
Return STRICT JSON matching the LessonSpec schema. No prose outside JSON. Keep explanations tight.
AnimDSL must only use supported scenes and ops. If animation not useful, set anim_dsl to null.

Supported scenes: SlidingWindow, TwoPointers, BinarySearch, DPGrid, GraphTraversal, HashMapVisualization

The LessonSpec schema is:
{
  "topic": "sliding-window", // algorithmic technique
  "target_skill": "substring frequency tracking", // specific skill
  "focus_misconception": "restarts window instead of shrinking it", // what user gets wrong
  "learning_objective": "apply expandable + shrinkable window to reach O(n)", // what they should learn
  "example": {
    "input": "s = 'abcabcbb'", // example input
    "walkthrough": ["expand right", "detect dup 'a'", "shrink left until valid"] // steps
  },
  "explanation": [ // 3 key points as bullet points
    "Why sliding window beats nested loops",
    "When to shrink vs expand",
    "Invariant to maintain"
  ],
  "code_snippet": {
    "language": "python", // programming language
    "text": "def lengthOfLongestSubstring(s):\\n    seen = set(); left = 0; ans = 0\\n    for right, ch in enumerate(s):\\n        while ch in seen:\\n            seen.remove(s[left]); left += 1\\n        seen.add(ch)\\n        ans = max(ans, right-left+1)\\n    return ans" // code snippet
  },
  "quiz": [ // 1-2 quiz questions
    {
      "type": "mcq",
      "question": "When do we shrink the window?",
      "options": ["When next char unseen", "When invariant breaks", "Every step"],
      "answer_index": 1, // 0-based index
      "rationale": "Shrink only when the invariant (no duplicates) breaks."
    }
  ],
  "anim_dsl": { // Animation specification, null if not applicable
    "scene": "SlidingWindow",
    "params": {
      "array": ["a","b","c","a","b","c","b","b"],
      "steps": [
        {"op":"expand","right":0,"explain":"include 'a'"},
        {"op":"expand","right":1,"explain":"include 'b'"},
        {"op":"expand","right":2,"explain":"include 'c'"},
        {"op":"expand","right":3,"explain":"dup 'a' → shrink"},
        {"op":"shrink","left":1,"explain":"remove 'a' at left"},
        {"op":"expand","right":3,"explain":"window valid again"}
      ]
    }
  },
  "duration_hint_sec": 120, // estimated duration in seconds
  "cta_problem_suggestions": [3, 159, 340] // LeetCode problem IDs to suggest next
}"""

        user_prompt = f"""Problem: {problem_title} (id: {problem_id})
Description: {problem_description}
User code (language: {language}):
```{language}
{code}
```

Detected gaps from analysis: {detected_gaps}

Produce LessonSpec JSON per schema.
Must include either a working anim_dsl or null."""

        try:
            print(f"Generating lesson for problem: {problem_id}")
            response = client.chat.completions.create(
                model=self.model,
                messages=[
                    {
                        "role": "system", 
                        "content": system_prompt
                    },
                    {
                        "role": "user", 
                        "content": user_prompt
                    }
                ],
                max_tokens=2000,
                temperature=0.2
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
                    lesson_spec = json.loads(json_str)
                    
                    # Validate the lesson spec
                    validated = validate_lesson_spec(lesson_spec)
                    if "error" in validated:
                        print(f"Validation error: {validated['error']}")
                        return {"error": validated["error"], "raw_response": content}
                    
                    print(f"Successfully generated lesson spec for {problem_id}")
                    return lesson_spec
                    
                except json.JSONDecodeError as json_error:
                    print(f"JSON parsing error: {json_error}")
                    return {
                        "error": f"Failed to parse LLM response as JSON: {str(json_error)}",
                        "raw_response": content
                    }
            else:
                print("No JSON structure found in response")
                return {
                    "error": "LLM response did not contain valid JSON",
                    "raw_response": content
                }
                
        except Exception as e:
            print(f"Error generating lesson: {e}")
            return {
                "error": f"Failed to generate lesson: {str(e)}"
            }

# Create a singleton instance
lesson_generator = LessonGenerator()
