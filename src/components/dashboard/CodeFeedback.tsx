import { Button } from "@/components/ui/button";
import { Code, TrendingUp, ArrowRight } from "lucide-react";

const CodeFeedback = () => {
  const badges = [
    { label: "Time: O(n²)", type: "warning", color: "bg-yellow-100 text-yellow-800 border-yellow-200" },
    { label: "Space: O(1)", type: "success", color: "bg-success/10 text-success border-success/20" },
    { label: "Nested Loops", type: "info", color: "bg-blue-100 text-blue-800 border-blue-200" },
  ];

  return (
    <div className="card-elevated p-6 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <Code className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-primary">Latest Code Feedback</h3>
            <p className="text-sm text-secondary">Two Sum - Attempt #2</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-1 text-success">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-medium">Improved</span>
        </div>
      </div>
      
      <div className="space-y-4">
        {/* Analysis Badges */}
        <div className="flex flex-wrap gap-2">
          {badges.map((badge, index) => (
            <span
              key={index}
              className={`px-2 py-1 rounded-full text-xs font-medium border ${badge.color}`}
            >
              {badge.label}
            </span>
          ))}
        </div>
        
        {/* Tip */}
        <div className="bg-skill/5 border border-skill/20 rounded-lg p-3">
          <p className="text-sm text-primary">
            <span className="font-medium">💡 Tip:</span> Try O(n) via hash map lookup instead of nested loops.
          </p>
        </div>
        
        <Button 
          variant="outline" 
          className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
        >
          <span className="mr-2">View Full Analysis</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default CodeFeedback;