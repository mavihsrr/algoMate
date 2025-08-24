from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

# ==== MODELS =====
class CodeSubmission(BaseModel):
    user_id: str
    problem_id: str
    code: str

class LessonRequest(BaseModel):
    topic: str
    mistake: str

# ==== ROUTES =====
@app.get("/")
def root():
    return {"message": "CodeMentor Backend Live 🚀"}

@app.post("/analyzeCode")
def analyze_code(submission: CodeSubmission):
    # TODO: integrate Gemini API here
    return {
        "complexity": "O(n^2)",
        "style": "Brute force",
        "suggestion": "Use hashmap to optimize",
        "nextProblem": "3Sum"
    }

from fastapi import FastAPI, Body, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List, Optional
import leetcode_problems
import together_api
from lessons import lessons_router
from bland_api import BlandAI
import os

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Update this in production to your frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files directory for serving videos, thumbnails, etc.
static_dir = os.path.join(os.path.dirname(__file__), "static")
os.makedirs(static_dir, exist_ok=True)
app.mount("/static", StaticFiles(directory=static_dir), name="static")

# Include lessons router
app.include_router(lessons_router)

# ==== MODELS =====
class CodeSubmission(BaseModel):
    user_id: str
    problem_id: str
    code: str

class LessonRequest(BaseModel):
    topic: str
    mistake: str

# ==== ROUTES =====
@app.get("/")
def root():
    return {"message": "CodeMentor Backend Live 🚀"}

@app.get("/problems")
def get_problems(query: Optional[str] = None, limit: int = 20):
    """Search problems by title and other fields"""
    try:
        problems = leetcode_problems.search_problems(query, limit)
        return {"problems": problems}
    except Exception as e:
        print(f"Error searching problems: {e}")
        return {"problems": [], "error": str(e)}

@app.get("/problems/{problem_id}")
def get_problem(problem_id: str):
    """Get a problem by ID"""
    problem = leetcode_problems.get_problem_by_id(problem_id)
    if not problem:
        return {"error": f"Problem with ID {problem_id} not found"}
    return {"problem": problem}

@app.post("/analyzeCode")
def analyze_code(submission: CodeSubmission):
    """Analyze code using Together API (Llama 3.3)"""
    
    # Validate input
    if not submission.code or submission.code.strip() == "":
        return {
            "complexity": "N/A",
            "style": "N/A", 
            "suggestion": "No code provided for analysis. Please enter your code first.",
            "nextProblem": "Two Sum",
            "error": "Empty code submission"
        }
    
    if len(submission.code.strip()) < 10:
        return {
            "complexity": "N/A",
            "style": "N/A",
            "suggestion": "Code too short for meaningful analysis. Please provide a complete solution.",
            "nextProblem": "Two Sum", 
            "error": "Code too short"
        }
    
    # Get problem description if available
    problem = leetcode_problems.get_problem_by_id(submission.problem_id)
    problem_description = problem.get("description", "") if problem else ""
    
    # Call Together API to analyze the code
    try:
        analysis = together_api.analyze_code(
            problem_id=submission.problem_id, 
            code=submission.code,
            problem_description=problem_description
        )
        
        # Add additional metadata
        analysis["analyzed_at"] = "now"
        analysis["problem_title"] = problem.get("title", submission.problem_id) if problem else submission.problem_id
        
        return analysis
        
    except Exception as e:
        print(f"Error in analyze_code endpoint: {e}")
        return {
            "complexity": "Error",
            "style": "Error",
            "suggestion": f"Analysis failed: {str(e)}",
            "nextProblem": "Two Sum",
            "error": str(e)
        }

@app.post("/generateLesson")
def generate_lesson(req: LessonRequest):
    # TODO: Gemini micro-lesson
    return {
        "topic": req.topic,
        "lesson": f"Here's a short lesson on {req.topic}, focused on fixing: {req.mistake}"
    }

# ==== PHONE CALL FUNCTIONALITY =====
class CallRequest(BaseModel):
    phone_number: str

@app.post("/initiate-call")
def initiate_call(call_request: CallRequest):
    """Initiate a call using Bland AI"""
    try:
        # Validate phone number format (basic validation)
        phone = call_request.phone_number.strip()
        if not phone:
            return {
                "success": False,
                "error": "Phone number is required",
                "message": "Phone number cannot be empty"
            }
        
        # Validate it's a 10-digit number
        if len(phone) != 10 or not phone.isdigit():
            return {
                "success": False,
                "error": "Invalid phone number format",
                "message": "Please provide a valid 10-digit Indian mobile number"
            }
        
        print(f"🔄 Initiating call for phone number: {phone}")
        
        # Initialize Bland AI and make the call
        bland_ai = BlandAI()
        result = bland_ai.initiate_call(phone)
        
        print(f"📞 Call result: {result}")
        
        return result
        
    except Exception as e:
        print(f"❌ Exception in initiate_call endpoint: {e}")
        return {
            "success": False,
            "error": str(e),
            "message": "Failed to initiate call due to server error"
        }
