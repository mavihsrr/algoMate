import pandas as pd
import json
import os
from pathlib import Path

# Get the absolute path to the CSV file
csv_path = Path(__file__).parent / "Easy_leetcode_problem (1).csv"

def load_problems():
    """Load problems from CSV file"""
    try:
        df = pd.read_csv(csv_path)
        # Clean up and convert to dict
        problems = df.fillna('').to_dict(orient='records')
        return problems
    except Exception as e:
        print(f"Error loading problems: {e}")
        return []

def get_problem_by_id(problem_id):
    """Get a problem by ID"""
    problems = load_problems()
    for problem in problems:
        if str(problem.get('id')) == str(problem_id):
            return problem
    return None

def search_problems(query="", limit=10):
    """Search problems by title and other fields"""
    problems = load_problems()
    if not query or query.strip() == "":
        return problems[:limit]
    
    query = query.lower().strip()
    results = []
    
    # Search by multiple fields
    for problem in problems:
        # Check multiple fields for matches
        title = str(problem.get('title', '')).lower()
        description = str(problem.get('description', '')).lower()
        topics = str(problem.get('related_topics', '')).lower()
        companies = str(problem.get('companies', '')).lower()
        
        # Add problem if query found in any field
        if (query in title or 
            query in description or 
            query in topics or 
            query in companies):
            results.append(problem)
            if len(results) >= limit:
                break
    
    print(f"Search '{query}' found {len(results)} results")
    return results
