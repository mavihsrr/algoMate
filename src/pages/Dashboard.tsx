import WelcomePanel from "@/components/dashboard/WelcomePanel";
import DailyMission from "@/components/dashboard/DailyMission";
import StreakCard from "@/components/dashboard/StreakCard";
import SkillTreeSnapshot from "@/components/dashboard/SkillTreeSnapshot";
import CodeFeedback from "@/components/dashboard/CodeFeedback";
import MiniLessonCard from "@/components/lessons/MiniLessonCard";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Clock, ArrowRight, Target, Zap } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Welcome Panel */}
      <WelcomePanel />
      
      {/* Row 1: Daily Mission & Streak */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DailyMission />
        <StreakCard />
      </div>
      
      {/* Row 2: Skill Tree, Code Feedback, Mini Lesson */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SkillTreeSnapshot />
        <CodeFeedback />
        <MiniLessonCard 
          id="hash-map-patterns"
          title="Hash Map Patterns"
          category="Algorithm Techniques"
          progress={66}
          duration={8}
          isCompleted={false}
        />
      </div>
      
      {/* Row 3: Recommendations & Peer Suggestion */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recommendations Queue */}
        <div className="card-elevated p-6 card-hover">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">Recommended for You</h3>
              <p className="text-sm text-secondary">Personalized problem queue</p>
            </div>
          </div>
          
          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="badge-skill">Arrays</span>
            <span className="badge-success">Medium</span>
            <span className="px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs">15 min</span>
          </div>
          
          {/* Problem List */}
          <div className="space-y-3">
            {[
              { name: "3Sum", tags: ["Arrays", "Two Pointers"], time: "15 min", difficulty: "Medium" },
              { name: "Group Anagrams", tags: ["Hash Map", "Strings"], time: "20 min", difficulty: "Medium" },
              { name: "Valid Parentheses", tags: ["Stack"], time: "10 min", difficulty: "Easy" }
            ].map((problem, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="space-y-1">
                  <div className="font-medium text-primary">{problem.name}</div>
                  <div className="flex items-center space-x-2 text-xs text-secondary">
                    <Clock className="w-3 h-3" />
                    <span>{problem.time}</span>
                    <span>•</span>
                    <span className={problem.difficulty === 'Easy' ? 'text-success' : 'text-yellow-600'}>
                      {problem.difficulty}
                    </span>
                  </div>
                </div>
                <Button size="sm" variant="outline">Start</Button>
              </div>
            ))}
          </div>
        </div>
        
        {/* Peer Suggestion */}
        <div className="card-elevated p-6 card-hover">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-skill/10 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-skill" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">Study Partner</h3>
              <p className="text-sm text-secondary">Complementary match found</p>
            </div>
          </div>
          
          {/* Peer Profile */}
          <div className="bg-gradient-to-br from-skill/5 to-primary/5 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 bg-skill rounded-full flex items-center justify-center text-skill-foreground font-semibold">
                AM
              </div>
              <div>
                <div className="font-semibold text-primary">Alex M.</div>
                <div className="text-sm text-secondary">CS @ Stanford</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-secondary">Compatibility</span>
                <span className="font-semibold text-success">87%</span>
              </div>
              
              <div className="flex flex-wrap gap-1">
                <span className="badge-success">Strong in DP</span>
                <span className="badge-streak">Evening learner</span>
              </div>
            </div>
          </div>
          
          <Button className="w-full bg-skill hover:bg-skill/90 text-skill-foreground">
            <Users className="w-4 h-4 mr-2" />
            Pair Up
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;