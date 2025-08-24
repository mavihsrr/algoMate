import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, BookOpen, CheckCircle } from "lucide-react";

export type LessonContent = {
  id: string;
  title: string;
  description: string;
  pages: {
    id: string;
    type: "explanation" | "code" | "quiz";
    content: string;
    codeSnippet?: string;
    quizOptions?: string[];
    quizAnswer?: number;
  }[];
};

type MiniLessonProps = {
  lesson: LessonContent;
  onComplete?: () => void;
  onClose?: () => void;
};

const MiniLesson = ({ lesson, onComplete, onClose }: MiniLessonProps) => {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showAnswer, setShowAnswer] = useState<Record<string, boolean>>({});
  
  const currentPage = lesson.pages[currentPageIndex];
  const isFirstPage = currentPageIndex === 0;
  const isLastPage = currentPageIndex === lesson.pages.length - 1;
  const progress = ((currentPageIndex + 1) / lesson.pages.length) * 100;
  
  const handleNext = () => {
    if (isLastPage) {
      onComplete?.();
    } else {
      setCurrentPageIndex(currentPageIndex + 1);
    }
  };
  
  const handlePrevious = () => {
    if (!isFirstPage) {
      setCurrentPageIndex(currentPageIndex - 1);
    }
  };
  
  const handleQuizAnswer = (pageId: string, answerIndex: number) => {
    setQuizAnswers({ ...quizAnswers, [pageId]: answerIndex });
  };
  
  const checkAnswer = (pageId: string) => {
    setShowAnswer({ ...showAnswer, [pageId]: true });
  };
  
  const renderPageContent = () => {
    switch (currentPage.type) {
      case "explanation":
        return (
          <div className="prose prose-slate max-w-none">
            <div dangerouslySetInnerHTML={{ __html: currentPage.content }} />
          </div>
        );
        
      case "code":
        return (
          <div className="space-y-4">
            <div className="prose prose-slate max-w-none">
              <div dangerouslySetInnerHTML={{ __html: currentPage.content }} />
            </div>
            {currentPage.codeSnippet && (
              <div className="bg-muted p-4 rounded-md font-mono text-sm overflow-x-auto">
                <pre>{currentPage.codeSnippet}</pre>
              </div>
            )}
          </div>
        );
        
      case "quiz":
        return (
          <div className="space-y-6">
            <div className="prose prose-slate max-w-none">
              <div dangerouslySetInnerHTML={{ __html: currentPage.content }} />
            </div>
            
            {currentPage.quizOptions && (
              <div className="space-y-3">
                {currentPage.quizOptions.map((option, index) => (
                  <button
                    key={index}
                    className={`w-full text-left p-4 rounded-md border ${
                      quizAnswers[currentPage.id] === index 
                        ? "border-primary bg-primary/5" 
                        : "border-border hover:border-primary/50"
                    } transition-all`}
                    onClick={() => handleQuizAnswer(currentPage.id, index)}
                  >
                    {option}
                  </button>
                ))}
                
                {quizAnswers[currentPage.id] !== undefined && !showAnswer[currentPage.id] && (
                  <Button 
                    onClick={() => checkAnswer(currentPage.id)}
                    className="w-full mt-4"
                  >
                    Check Answer
                  </Button>
                )}
                
                {showAnswer[currentPage.id] && (
                  <div className={`p-4 rounded-md mt-4 ${
                    quizAnswers[currentPage.id] === currentPage.quizAnswer 
                      ? "bg-success/10 text-success" 
                      : "bg-destructive/10 text-destructive"
                  }`}>
                    {quizAnswers[currentPage.id] === currentPage.quizAnswer ? (
                      <div className="flex items-center">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        <span>Correct! Well done.</span>
                      </div>
                    ) : (
                      <div>
                        <p>Not quite. The correct answer is:</p>
                        <p className="font-medium mt-2">{currentPage.quizOptions?.[currentPage.quizAnswer || 0]}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <div className="card-elevated p-6 flex flex-col min-h-[500px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-lg">{lesson.title}</h2>
            <p className="text-sm text-muted-foreground">{currentPageIndex + 1} of {lesson.pages.length}</p>
          </div>
        </div>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose}>
            <span className="sr-only">Close</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </Button>
        )}
      </div>
      
      {/* Progress bar */}
      <div className="mb-6">
        <Progress value={progress} className="h-2" />
      </div>
      
      {/* Content */}
      <div className="flex-grow mb-6 overflow-y-auto">
        {renderPageContent()}
      </div>
      
      {/* Navigation */}
      <div className="flex justify-between mt-auto pt-4 border-t">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={isFirstPage}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>
        
        <Button onClick={handleNext}>
          {isLastPage ? "Complete" : "Next"}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default MiniLesson;
