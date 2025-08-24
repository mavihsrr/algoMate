from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional, Union

class QuizOption(BaseModel):
    type: str = Field(..., description="Type of quiz question (mcq, code-complete)")
    question: str = Field(..., description="The question text")
    options: List[str] = Field(..., description="List of possible answers")
    answer_index: int = Field(..., description="Index of the correct answer")
    rationale: str = Field(..., description="Explanation of why the answer is correct")

class Example(BaseModel):
    input: str = Field(..., description="Example input")
    walkthrough: List[str] = Field(..., description="Step-by-step explanation")

class CodeSnippet(BaseModel):
    language: str = Field(..., description="Programming language of the code")
    text: str = Field(..., description="Code snippet text")

class AnimStep(BaseModel):
    op: str = Field(..., description="Operation (expand, shrink, etc.)")
    explain: Optional[str] = Field(None, description="Explanation text for this step")
    left: Optional[int] = Field(None, description="Left pointer index for shrink operations")
    right: Optional[int] = Field(None, description="Right pointer index for expand operations")

class AnimDSL(BaseModel):
    scene: str = Field(..., description="Scene type (SlidingWindow, TwoPointers, etc.)")
    params: Dict[str, Any] = Field(..., description="Scene parameters")

class LessonSpec(BaseModel):
    topic: str = Field(..., description="The lesson topic (e.g., sliding-window)")
    target_skill: str = Field(..., description="Specific skill being taught")
    focus_misconception: str = Field(..., description="Common misconception being addressed")
    learning_objective: str = Field(..., description="What the student should learn")
    example: Example = Field(..., description="Example for the lesson")
    explanation: List[str] = Field(..., description="Key explanation points")
    code_snippet: CodeSnippet = Field(..., description="Code example for the lesson")
    quiz: List[QuizOption] = Field(..., description="Quiz questions")
    anim_dsl: Optional[AnimDSL] = Field(None, description="Animation specification")
    duration_hint_sec: int = Field(..., description="Estimated duration in seconds")
    cta_problem_suggestions: List[int] = Field(..., description="Suggested problem IDs for practice")

def validate_lesson_spec(data: Dict[str, Any]) -> Union[LessonSpec, Dict[str, str]]:
    """Validate the lesson spec JSON"""
    try:
        return LessonSpec(**data)
    except Exception as e:
        return {"error": f"Invalid LessonSpec: {str(e)}"}
