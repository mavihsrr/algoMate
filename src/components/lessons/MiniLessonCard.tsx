import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

type MiniLessonCardProps = {
  id: string;
  title: string;
  category: string;
  progress: number;
  duration: number;
  isCompleted?: boolean;
};

const MiniLessonCard = ({ 
  id, 
  title, 
  category, 
  progress, 
  duration, 
  isCompleted = false 
}: MiniLessonCardProps) => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate(`/lessons/${id}`);
  };
  
  return (
    <div className="card-elevated p-6 card-hover">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-primary">Mini-Lesson</h3>
          <p className="text-sm text-secondary">{category}</p>
        </div>
      </div>
      
      <h4 className="font-medium text-lg mb-4">{title}</h4>
      
      <div className="space-y-3">
        {!isCompleted ? (
          <>
            <div className="bg-muted/50 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-secondary">{Math.round(duration * progress / 100)} of {duration} minutes</span>
              {progress === 0 ? (
                <span className="font-medium text-primary">Start now</span>
              ) : (
                <span className="font-medium text-primary">Continue</span>
              )}
            </div>
            
            <Button 
              className="w-full"
              onClick={handleClick}
            >
              {progress === 0 ? "Start Lesson" : "Resume Lesson"}
            </Button>
          </>
        ) : (
          <>
            <div className="bg-muted/50 rounded-full h-2">
              <div className="bg-success h-2 rounded-full w-full" />
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-secondary">{duration} minutes</span>
              <span className="font-medium text-success">Completed</span>
            </div>
            
            <Button 
              variant="outline"
              className="w-full"
              onClick={handleClick}
            >
              Review Lesson
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default MiniLessonCard;
