import { useState, useEffect, useRef } from "react";
import { 
  Crown, Lock, Target, ArrowRight, Filter, Star, 
  Zap, Bookmark, Code, FileCode, BarChart2, Database, Network,
  Cpu, GitBranch, Layers, Shuffle, Sparkles, BrainCircuit
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";

interface SkillNode {
  id: string;
  name: string;
  description: string;
  status: 'locked' | 'available' | 'in-progress' | 'mastered';
  prerequisites: string[];
  progress?: number;
  xp: number;
  position: { x: number; y: number };
  connections: string[];
  icon: React.ElementType;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  problems: number;
  completedProblems?: number;
  category: 'foundations' | 'algorithms' | 'data-structures' | 'system-design';
  color?: string;
}

const SkillTree = () => {
  const [selectedNode, setSelectedNode] = useState<SkillNode | null>(null);
  const [filter, setFilter] = useState<'all' | 'foundations' | 'algorithms' | 'data-structures' | 'system-design'>('all');
  const [level, setLevel] = useState(3);
  const [totalXp, setTotalXp] = useState(1250);
  const [activeTab, setActiveTab] = useState<string>('visual');

  const skills: SkillNode[] = [
    {
      id: 'arrays',
      name: 'Arrays & Lists',
      description: 'Master fundamental sequential data storage and access patterns',
      status: 'mastered',
      prerequisites: [],
      xp: 250,
      position: { x: 10, y: 40 },
      connections: ['hashmaps', 'sorting', 'twopointers'],
      icon: Layers,
      difficulty: 'beginner',
      problems: 12,
      completedProblems: 12,
      category: 'foundations',
      color: '#4CAF50'
    },
    {
      id: 'hashmaps',
      name: 'Hash Maps',
      description: 'Key-value mappings for O(1) lookups and efficient data retrieval',
      status: 'in-progress',
      prerequisites: ['arrays'],
      progress: 75,
      xp: 300,
      position: { x: 25, y: 20 },
      connections: ['strings', 'greedy'],
      icon: Database,
      difficulty: 'beginner',
      problems: 8,
      completedProblems: 6,
      category: 'data-structures',
      color: '#2196F3'
    },
    {
      id: 'sorting',
      name: 'Sorting Algorithms',
      description: 'Methods for organizing data in specific sequences',
      status: 'mastered',
      prerequisites: ['arrays'],
      xp: 280,
      position: { x: 25, y: 60 },
      connections: ['binarysearch', 'divideconquer'],
      icon: Shuffle,
      difficulty: 'beginner',
      problems: 10,
      completedProblems: 10,
      category: 'algorithms',
      color: '#4CAF50'
    },
    {
      id: 'twopointers',
      name: 'Two Pointers',
      description: 'Elegant technique for array problems with paired elements',
      status: 'available',
      prerequisites: ['arrays'],
      xp: 350,
      position: { x: 40, y: 30 },
      connections: ['slidingwindow'],
      icon: GitBranch,
      difficulty: 'intermediate',
      problems: 15,
      completedProblems: 0,
      category: 'algorithms',
      color: '#FF9800'
    },
    {
      id: 'strings',
      name: 'String Algorithms',
      description: 'Text processing, pattern matching, and string manipulation',
      status: 'locked',
      prerequisites: ['hashmaps'],
      xp: 320,
      position: { x: 40, y: 10 },
      connections: ['dp'],
      icon: FileCode,
      difficulty: 'intermediate',
      problems: 12,
      category: 'algorithms',
      color: '#9C27B0'
    },
    {
      id: 'greedy',
      name: 'Greedy Algorithms',
      description: 'Making locally optimal choices at each stage',
      status: 'locked',
      prerequisites: ['hashmaps'],
      xp: 350,
      position: { x: 40, y: 50 },
      connections: ['dp'],
      icon: Zap,
      difficulty: 'intermediate',
      problems: 8,
      category: 'algorithms',
      color: '#FF5722'
    },
    {
      id: 'binarysearch',
      name: 'Binary Search',
      description: 'Efficient searching in sorted arrays with divide and conquer',
      status: 'available',
      prerequisites: ['sorting'],
      xp: 400,
      position: { x: 40, y: 70 },
      connections: ['trees'],
      icon: Target,
      difficulty: 'intermediate',
      problems: 10,
      category: 'algorithms',
      color: '#FF9800'
    },
    {
      id: 'divideconquer',
      name: 'Divide & Conquer',
      description: 'Breaking problems into smaller subproblems',
      status: 'locked',
      prerequisites: ['sorting'],
      xp: 420,
      position: { x: 40, y: 90 },
      connections: ['dp', 'recursion'],
      icon: Layers,
      difficulty: 'intermediate',
      problems: 8,
      category: 'algorithms',
      color: '#9C27B0'
    },
    {
      id: 'slidingwindow',
      name: 'Sliding Window',
      description: 'Optimize subarray operations with dynamic windows',
      status: 'locked',
      prerequisites: ['twopointers'],
      xp: 380,
      position: { x: 55, y: 40 },
      connections: ['dp'],
      icon: Bookmark,
      difficulty: 'intermediate',
      problems: 10,
      category: 'algorithms',
      color: '#9C27B0'
    },
    {
      id: 'dp',
      name: 'Dynamic Programming',
      description: 'Solve complex problems by breaking them into simpler subproblems',
      status: 'locked',
      prerequisites: ['strings', 'slidingwindow', 'greedy'],
      xp: 500,
      position: { x: 60, y: 25 },
      connections: ['advanced-dp'],
      icon: BrainCircuit,
      difficulty: 'advanced',
      problems: 20,
      category: 'algorithms',
      color: '#F44336'
    },
    {
      id: 'trees',
      name: 'Trees & BST',
      description: 'Hierarchical data structures and binary search trees',
      status: 'locked',
      prerequisites: ['binarysearch'],
      xp: 450,
      position: { x: 60, y: 75 },
      connections: ['graphs', 'advanced-trees'],
      icon: GitBranch,
      difficulty: 'intermediate',
      problems: 15,
      category: 'data-structures',
      color: '#9C27B0'
    },
    {
      id: 'recursion',
      name: 'Recursion & Backtracking',
      description: 'Self-referential problem solving with tracking',
      status: 'locked',
      prerequisites: ['divideconquer'],
      xp: 450,
      position: { x: 60, y: 90 },
      connections: ['advanced-algorithms'],
      icon: Cpu,
      difficulty: 'intermediate',
      problems: 12,
      category: 'foundations',
      color: '#9C27B0'
    },
    {
      id: 'graphs',
      name: 'Graphs',
      description: 'Complex relationships and traversal algorithms',
      status: 'locked',
      prerequisites: ['trees', 'dp'],
      xp: 600,
      position: { x: 75, y: 60 },
      connections: ['advanced-graphs'],
      icon: Network,
      difficulty: 'advanced',
      problems: 18,
      category: 'data-structures',
      color: '#F44336'
    },
    {
      id: 'advanced-dp',
      name: 'Advanced DP',
      description: 'Complex state transitions and optimization problems',
      status: 'locked',
      prerequisites: ['dp'],
      xp: 700,
      position: { x: 80, y: 20 },
      connections: ['system-design'],
      icon: Sparkles,
      difficulty: 'advanced',
      problems: 15,
      category: 'algorithms',
      color: '#F44336'
    },
    {
      id: 'advanced-trees',
      name: 'Advanced Trees',
      description: 'Balanced trees, trie structures and complex tree algorithms',
      status: 'locked',
      prerequisites: ['trees'],
      xp: 650,
      position: { x: 80, y: 80 },
      connections: ['system-design'],
      icon: GitBranch,
      difficulty: 'advanced',
      problems: 12,
      category: 'data-structures',
      color: '#F44336'
    },
    {
      id: 'advanced-graphs',
      name: 'Advanced Graphs',
      description: 'Network flow, minimum spanning trees, and shortest paths',
      status: 'locked',
      prerequisites: ['graphs'],
      xp: 750,
      position: { x: 90, y: 60 },
      connections: ['system-design'],
      icon: Network,
      difficulty: 'advanced',
      problems: 10,
      category: 'algorithms',
      color: '#F44336'
    },
    {
      id: 'advanced-algorithms',
      name: 'Algorithm Design',
      description: 'Creating efficient algorithms for complex problems',
      status: 'locked',
      prerequisites: ['recursion'],
      xp: 700,
      position: { x: 80, y: 90 },
      connections: ['system-design'],
      icon: Code,
      difficulty: 'advanced',
      problems: 8,
      category: 'algorithms',
      color: '#F44336'
    },
    {
      id: 'system-design',
      name: 'System Design',
      description: 'Architecting scalable and efficient software systems',
      status: 'locked',
      prerequisites: ['advanced-dp', 'advanced-graphs', 'advanced-trees', 'advanced-algorithms'],
      xp: 1000,
      position: { x: 95, y: 50 },
      connections: [],
      icon: Cpu,
      difficulty: 'advanced',
      problems: 10,
      category: 'system-design',
      color: '#673AB7'
    }
  ];

  const getNodeStyle = (node: SkillNode) => {
    const baseStyle = "absolute w-16 h-16 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110";
    
    switch (node.status) {
      case 'mastered':
        return `${baseStyle} bg-success text-success-foreground border-success shadow-lg shadow-success/20`;
      case 'in-progress':
        return `${baseStyle} bg-primary/10 text-primary border-primary border-dashed animate-pulse`;
      case 'available':
        return `${baseStyle} bg-card text-primary border-primary border-2 shadow-md hover:shadow-lg`;
      case 'locked':
        return `${baseStyle} bg-muted text-muted-foreground border-border opacity-60`;
      default:
        return baseStyle;
    }
  };

  const getIcon = (status: string) => {
    switch (status) {
      case 'mastered':
        return <Crown className="w-6 h-6" />;
      case 'in-progress':
        return <Target className="w-6 h-6" />;
      case 'available':
        return <Star className="w-6 h-6" />;
      case 'locked':
        return <Lock className="w-6 h-6" />;
      default:
        return null;
    }
  };

  // Find node by id
  const getNodeById = (id: string) => {
    return skills.find(node => node.id === id);
  };

  // Filter skills based on selected category
  const filteredSkills = skills.filter(skill => {
    if (filter === 'all') return true;
    return skill.category === filter;
  });

  // Calculate progress percentage for each category
  const categoryProgress = {
    foundations: calculateCategoryProgress('foundations'),
    algorithms: calculateCategoryProgress('algorithms'),
    'data-structures': calculateCategoryProgress('data-structures'),
    'system-design': calculateCategoryProgress('system-design')
  };

  function calculateCategoryProgress(category: string): number {
    const categorySkills = skills.filter(skill => skill.category === category);
    if (categorySkills.length === 0) return 0;

    const masteredCount = categorySkills.filter(skill => skill.status === 'mastered').length;
    const inProgressCount = categorySkills.filter(skill => skill.status === 'in-progress').length;
    
    return Math.round(((masteredCount + (inProgressCount * 0.5)) / categorySkills.length) * 100);
  }

  return (
    <div className="container mx-auto py-6 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            Your Skill Tree
          </h1>
          <p className="text-muted-foreground mt-1">Track your learning journey and unlock new skills</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
          <div className="bg-card rounded-lg shadow-md p-3 flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Crown className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total XP</p>
              <p className="font-bold">{totalXp} XP</p>
            </div>
          </div>
          
          <div className="bg-card rounded-lg shadow-md p-3 flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
              <Zap className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Level</p>
              <p className="font-bold">{level}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Skill Tree</h1>
          <p className="text-secondary mt-1">Your personalized learning journey</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            All Skills
          </Button>
          
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-success/10 text-success border-success/20">
              2 Mastered
            </Badge>
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
              1 In Progress
            </Badge>
            <Badge variant="outline" className="bg-skill/10 text-skill border-skill/20">
              2 Available
            </Badge>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="bg-gradient-to-br from-green-500/10 to-green-700/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <Code className="h-5 w-5 text-green-500" />
                <h3 className="font-medium">Foundations</h3>
              </div>
              <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                {categoryProgress.foundations}%
              </Badge>
            </div>
            <Progress value={categoryProgress.foundations} className="h-2 bg-green-500/20" />
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-700/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <Cpu className="h-5 w-5 text-blue-500" />
                <h3 className="font-medium">Algorithms</h3>
              </div>
              <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                {categoryProgress.algorithms}%
              </Badge>
            </div>
            <Progress value={categoryProgress.algorithms} className="h-2 bg-blue-500/20" />
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-700/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <Database className="h-5 w-5 text-purple-500" />
                <h3 className="font-medium">Data Structures</h3>
              </div>
              <Badge variant="outline" className="bg-purple-500/10 text-purple-500 border-purple-500/20">
                {categoryProgress['data-structures']}%
              </Badge>
            </div>
            <Progress value={categoryProgress['data-structures']} className="h-2 bg-purple-500/20" />
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-amber-500/10 to-amber-700/10 border-amber-500/20">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <BarChart2 className="h-5 w-5 text-amber-500" />
                <h3 className="font-medium">System Design</h3>
              </div>
              <Badge variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/20">
                {categoryProgress['system-design']}%
              </Badge>
            </div>
            <Progress value={categoryProgress['system-design']} className="h-2 bg-amber-500/20" />
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="visual" className="mb-6" onValueChange={value => setActiveTab(value)}>
        <TabsList className="grid w-full grid-cols-2 sm:w-[400px]">
          <TabsTrigger value="visual">
            <Target className="h-4 w-4 mr-2" />
            Visual Tree
          </TabsTrigger>
          <TabsTrigger value="list">
            <Filter className="h-4 w-4 mr-2" />
            List View
          </TabsTrigger>
        </TabsList>
        
        <div className="mt-4">
          <div className="bg-card/50 p-2 rounded-lg flex flex-wrap gap-2 mb-4">
            <Button 
              variant={filter === 'all' ? 'default' : 'outline'} 
              size="sm" 
              onClick={() => setFilter('all')}
              className="rounded-full"
            >
              All Skills
            </Button>
            <Button 
              variant={filter === 'foundations' ? 'default' : 'outline'} 
              size="sm" 
              onClick={() => setFilter('foundations')}
              className="rounded-full text-green-500"
            >
              <Code className="h-4 w-4 mr-1" />
              Foundations
            </Button>
            <Button 
              variant={filter === 'algorithms' ? 'default' : 'outline'} 
              size="sm" 
              onClick={() => setFilter('algorithms')}
              className="rounded-full text-blue-500"
            >
              <Cpu className="h-4 w-4 mr-1" />
              Algorithms
            </Button>
            <Button 
              variant={filter === 'data-structures' ? 'default' : 'outline'} 
              size="sm" 
              onClick={() => setFilter('data-structures')}
              className="rounded-full text-purple-500"
            >
              <Database className="h-4 w-4 mr-1" />
              Data Structures
            </Button>
            <Button 
              variant={filter === 'system-design' ? 'default' : 'outline'} 
              size="sm" 
              onClick={() => setFilter('system-design')}
              className="rounded-full text-amber-500"
            >
              <BarChart2 className="h-4 w-4 mr-1" />
              System Design
            </Button>
          </div>
        </div>
        
        <TabsContent value="visual" className="mt-0">
          <div className="lg:flex gap-6">
            <div className="lg:w-3/4 bg-gradient-to-br from-background to-card rounded-lg shadow-md p-4 relative min-h-[700px] overflow-hidden">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.15] pointer-events-none"></div>
              
              {/* Skill Tree Visualization */}
              <div className="relative w-full h-full">
                {/* Connection lines between nodes */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <defs>
                    <linearGradient id="mastered-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4CAF50" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#4CAF50" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2196F3" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#2196F3" stopOpacity="0.6" />
                    </linearGradient>
                    <linearGradient id="locked-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#9E9E9E" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#9E9E9E" stopOpacity="0.2" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  
                  {filteredSkills.map(skill =>
                    skill.connections
                      .filter(targetId => {
                        const target = getNodeById(targetId);
                        return filter === 'all' || (target && target.category === filter);
                      })
                      .map(targetId => {
                        const target = getNodeById(targetId);
                        if (!target) return null;
                        
                        const pathId = `path-${skill.id}-${targetId}`;
                        return (
                          <g key={`${skill.id}-${targetId}`}>
                            <path
                              id={pathId}
                              d={`M ${skill.position.x}% ${skill.position.y}% Q ${(skill.position.x + target.position.x) / 2}% ${(skill.position.y + target.position.y) / 2 - 10}%, ${target.position.x}% ${target.position.y}%`}
                              fill="none"
                              stroke={
                                skill.status === 'mastered' && target.status === 'mastered'
                                  ? 'url(#mastered-gradient)'
                                  : skill.status === 'mastered' || skill.status === 'in-progress'
                                  ? 'url(#progress-gradient)'
                                  : 'url(#locked-gradient)'
                              }
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeDasharray={skill.status === 'locked' || target.status === 'locked' ? "5,5" : "none"}
                              className={`transition-all duration-300 ${
                                selectedNode?.id === skill.id || selectedNode?.id === targetId
                                  ? 'opacity-100 filter'
                                  : 'opacity-70'
                              }`}
                              style={{
                                filter: (skill.status === 'mastered' && target.status === 'mastered') ? 'url(#glow)' : 'none'
                              }}
                            />
                          </g>
                        );
                    })
                  )}
                </svg>
                
                {/* Skill nodes */}
                {filteredSkills.map(skill => (
                  <div
                    key={skill.id}
                    className={`absolute cursor-pointer transition-all duration-300 ${
                      selectedNode?.id === skill.id 
                        ? 'scale-110 z-10' 
                        : 'hover:scale-105'
                    }`}
                    style={{
                      left: `${skill.position.x}%`,
                      top: `${skill.position.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    onClick={() => setSelectedNode(skill)}
                  >
                    <div
                      className={`w-20 h-20 rounded-full flex flex-col items-center justify-center text-white shadow-lg relative group
                        ${skill.status === 'locked' ? 'opacity-60 grayscale' : 'opacity-100'}
                      `}
                      style={{
                        background: `radial-gradient(circle at 30% 30%, ${skill.color}, ${skill.color}CC)`,
                        boxShadow: skill.status === 'mastered' 
                          ? `0 0 15px ${skill.color}99` 
                          : skill.status === 'in-progress' 
                          ? `0 0 10px ${skill.color}66`
                          : 'none'
                      }}
                    >
                      {/* Skill Icon */}
                      <skill.icon className="h-8 w-8 mb-1" />
                      
                      {/* Status indicator */}
                      {skill.status === 'mastered' && (
                        <div className="absolute -top-1 -right-1 bg-green-500 rounded-full p-1 border-2 border-background">
                          <Star className="h-3 w-3 text-white" />
                        </div>
                      )}
                      {skill.status === 'in-progress' && (
                        <div className="absolute -top-1 -right-1 bg-blue-500 rounded-full p-1 border-2 border-background">
                          <div className="h-3 w-3 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
                        </div>
                      )}
                      
                      {/* XP Badge */}
                      <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center border-2 border-background">
                        {skill.xp >= 1000 ? '1k+' : skill.xp}
                      </div>
                      
                      {/* Difficulty Badge */}
                      <div className="absolute -bottom-1 -left-1 text-[10px] font-bold rounded-full py-0.5 px-2 border-2 border-background"
                        style={{
                          backgroundColor: 
                            skill.difficulty === 'beginner' ? '#4CAF50' :
                            skill.difficulty === 'intermediate' ? '#FF9800' : '#F44336',
                          color: 'white'
                        }}
                      >
                        {skill.difficulty === 'beginner' ? 'B' : 
                         skill.difficulty === 'intermediate' ? 'I' : 'A'}
                      </div>
                    </div>
                    
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-sm font-medium px-2 py-1 bg-background/80 rounded-md backdrop-blur-sm border border-border shadow-sm">
                      {skill.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/4 mt-6 lg:mt-0">
              {/* Skill Details Panel placeholder */}
              <div className="bg-card rounded-lg shadow-md p-4 text-center">
                <p className="text-muted-foreground">Select a skill to view details</p>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SkillTree;