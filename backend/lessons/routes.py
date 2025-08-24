from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Dict, Any, Optional

from .generator import lesson_generator
from .manim_worker.renderer import render_animation, create_placeholder_animation
import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from leetcode_problems import get_problem_by_id

router = APIRouter(prefix="/lessons", tags=["lessons"])

# ===== Models =====
class LessonRequest(BaseModel):
    user_id: str
    problem_id: str
    code: str
    language: str = "python"
    detected_gaps: Optional[str] = None

class LessonFeedback(BaseModel):
    lesson_id: str
    quiz_correct: bool
    time_spent_ms: int

# ===== Routes =====
@router.post("/generate")
async def generate_lesson(request: LessonRequest):
    """Generate a mini-lesson based on the user's code"""
    
    # Get problem details
    problem = get_problem_by_id(request.problem_id)
    if not problem:
        raise HTTPException(status_code=404, detail=f"Problem with ID {request.problem_id} not found")
    
    # Generate lesson spec
    lesson_spec = lesson_generator.generate_lesson_spec(
        problem_id=request.problem_id,
        problem_title=problem.get("title", "Unknown Problem"),
        problem_description=problem.get("description", ""),
        code=request.code,
        language=request.language,
        detected_gaps=request.detected_gaps or "Algorithmic inefficiency detected"
    )
    
    if "error" in lesson_spec:
        return {
            "error": lesson_spec["error"],
            "status": "failed"
        }
    
    # Store the lesson spec (in a real app, you'd save to a database)
    # For now, we'll just return it
    
    # Check if animation needs to be rendered
    animation_data = {}
    if lesson_spec.get("anim_dsl"):
        # Render the animation (or create a placeholder if rendering fails)
        try:
            animation_data = render_animation(lesson_spec["anim_dsl"])
            if "error" in animation_data:
                # Fallback to placeholder if rendering fails
                animation_data = create_placeholder_animation(lesson_spec["anim_dsl"]["scene"])
        except Exception as e:
            print(f"Error rendering animation: {e}")
            animation_data = {
                "error": f"Failed to render animation: {str(e)}",
                "fallback_url": "/static/placeholder.gif"
            }
    
    # Return the lesson spec along with any animation data
    return {
        "lesson_spec": lesson_spec,
        "animation": animation_data,
        "status": "success",
        "lesson_id": "demo_lesson_1"  # In a real app, you'd generate a unique ID
    }

@router.get("/{lesson_id}")
async def get_lesson(lesson_id: str):
    """Get a lesson by ID"""
    # In a real app, you'd fetch this from a database
    # For demo purposes, we'll return a mock lesson
    
    if lesson_id != "demo_lesson_1":
        raise HTTPException(status_code=404, detail=f"Lesson with ID {lesson_id} not found")
    
    # Return a mock lesson
    return {
        "lesson_spec": {
            "topic": "sliding-window",
            "target_skill": "substring frequency tracking",
            "focus_misconception": "restarts window instead of shrinking it",
            "learning_objective": "apply expandable + shrinkable window to reach O(n)",
            "example": {
                "input": "s = 'abcabcbb'",
                "walkthrough": ["expand right", "detect dup 'a'", "shrink left until valid"]
            },
            "explanation": [
                "Why sliding window beats nested loops",
                "When to shrink vs expand",
                "Invariant to maintain"
            ],
            "code_snippet": {
                "language": "python",
                "text": "def lengthOfLongestSubstring(s):\n    seen = set(); left = 0; ans = 0\n    for right, ch in enumerate(s):\n        while ch in seen:\n            seen.remove(s[left]); left += 1\n        seen.add(ch)\n        ans = max(ans, right-left+1)\n    return ans"
            },
            "quiz": [
                {
                    "type": "mcq",
                    "question": "When do we shrink the window?",
                    "options": ["When next char unseen", "When invariant breaks", "Every step"],
                    "answer_index": 1,
                    "rationale": "Shrink only when the invariant (no duplicates) breaks."
                }
            ],
            "duration_hint_sec": 120,
            "cta_problem_suggestions": [3, 159, 340]
        },
        "animation": {
            "video_url": "/static/placeholder.mp4",
            "thumbnail_url": "/static/placeholder.jpg"
        },
        "status": "success"
    }

@router.post("/feedback")
async def submit_feedback(feedback: LessonFeedback):
    """Submit feedback on a lesson"""
    # In a real app, you'd store this feedback in a database
    return {
        "status": "success",
        "message": f"Feedback received for lesson {feedback.lesson_id}"
    }
