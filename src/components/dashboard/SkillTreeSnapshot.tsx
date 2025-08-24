import { TreePine, Lock, Crown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SkillNode {
  id: string;
  name: string;
  status: 'locked' | 'available' | 'in-progress' | 'mastered';
  progress?: number;
}

const SkillTreeSnapshot = () => {
  const skills: SkillNode[] = [
    { id: '1', name: 'Arrays', status: 'mastered' },
    { id: '2', name: 'Hash Maps', status: 'in-progress', progress: 75 },
    { id: '3', name: 'Two Pointers', status: 'available' },
    { id: '4', name: 'Dynamic Programming', status: 'locked' },
    { id: '5', name: 'Graphs', status: 'locked' },
  ];

  const getNodeStyle = (status: string) => {
    switch (status) {
      case 'mastered':
        return 'bg-success text-success-foreground border-success';
      case 'in-progress':
        return 'bg-primary/10 text-primary border-primary';
      case 'available':
        return 'bg-card text-primary border-primary border-2 animate-pulse';
      case 'locked':
        return 'bg-muted text-muted-foreground border-border';
      default:
        return 'bg-muted';
    }
  };

  const getIcon = (status: string) => {
    switch (status) {
      case 'mastered':
        return <Crown className="w-4 h-4" />;
      case 'locked':
        return <Lock className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="card-elevated p-6 card-hover">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-skill/10 rounded-full flex items-center justify-center">
            <TreePine className="w-5 h-5 text-skill" />
          </div>
          <div>
            <h3 className="font-semibold text-primary">Skill Tree</h3>
            <p className="text-sm text-secondary">Your learning path</p>
          </div>
        </div>
      </div>
      
      {/* Mini Skill Tree Visualization */}
      <div className="space-y-3 mb-4">
        <div className="grid grid-cols-2 gap-2">
          {skills.slice(0, 4).map((skill) => (
            <div
              key={skill.id}
              className={`
                p-3 rounded-lg border text-center text-xs font-medium
                transition-all duration-300 hover:scale-105
                ${getNodeStyle(skill.status)}
              `}
            >
              <div className="flex items-center justify-center space-x-1 mb-1">
                {getIcon(skill.status)}
                <span>{skill.name}</span>
              </div>
              {skill.progress && (
                <div className="w-full bg-white/20 rounded-full h-1 mt-1">
                  <div 
                    className="bg-current h-1 rounded-full transition-all duration-500"
                    style={{ width: `${skill.progress}%` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <div className="text-xs text-secondary mb-2">Next unlock:</div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-skill/10 text-skill border border-skill/20 rounded-full text-sm">
            <span>Dynamic Programming</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </div>
      
      <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
        View Full Tree
      </Button>
    </div>
  );
};

export default SkillTreeSnapshot;