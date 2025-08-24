import React, { useState, useEffect } from "react";
import { Flame, Code, Play, RotateCw, BrainCircuit, Zap, Trophy, ArrowRight, Search, Loader2, Book, CheckCircle, XCircle, BarChart, HardDrive, Building, Tag, Heart, ChevronRight, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import AlgorithmVideoList from "@/components/videos/AlgorithmVideoList";
import mockVideos from "@/components/videos/mockData";
import { getRelevantVideos } from "@/utils/videoMatcher";
import ProblemDisplay from "@/components/practice/ProblemDisplay";
import ASTAnalysisDisplay from "@/components/analysis/ASTAnalysisDisplay";

const BACKEND_URL = "http://localhost:8000"; // Change if backend runs elsewhere

interface Problem {
  id: string;
  title: string;
  description: string;
  is_premium: string;
  acceptance_rate: string;
  frequency: string;
  url: string;
  discuss_count: string;
  accepted: string;
  submissions: string;
  companies: string;
  related_topics: string;
  likes: string;
  dislikes: string;
  rating: string;
  asked_by_faang: string;
  similar_questions: string;
  [key: string]: unknown;
}

interface AnalysisResult {
  complexity: string;
  space_complexity?: string;
  style: string;
  suggestion: string;
  nextProblem: string;
  full_analysis?: string;
  detailed_analysis?: string;
  correctness?: string;
  code_quality?: string;
  edge_cases?: string;
  ai_generated?: boolean;
  error?: string;
  ast_metrics?: {
    detected_language: string;
    lines_of_code: number;
    functions_count: number;
    classes_count: number;
    loops_count: number;
    conditions_count: number;
    variables_count: number;
    imports_count: number;
    complexity_score: number;
    function_names: string[];
    variable_names: string[];
    control_structures: string[];
    syntax_errors: string[];
    estimated_time_complexity: string;
    estimated_space_complexity: string;
    ast_analysis_available: boolean;
  };
}

// Language options for the code editor
const LANGUAGE_OPTIONS = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
];

const Practice = () => {
  const [userId, setUserId] = useState("user123"); // Default user for demo
  const [problems, setProblems] = useState<Problem[]>([]);
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Problem[]>([]);
  const [code, setCode] = useState("");
  const [codeLanguage, setCodeLanguage] = useState("javascript");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [problemLoading, setProblemLoading] = useState(false);
  const [error, setError] = useState("");
  const [xp, setXp] = useState(750);
  const [streak, setStreak] = useState(7);
  const [level, setLevel] = useState(4);
  const [showInsights, setShowInsights] = useState(false);
  const [activeView, setActiveView] = useState<'problem' | 'code' | 'insights'>(
    selectedProblem ? 'problem' : 'code'
  );
  
  // Get difficulty label for problem
  const getDifficultyLabel = (problem: Problem) => {
    // Default to Easy for the current dataset
    return 'Easy';
  };

  // Get difficulty color based on problem difficulty
  const getDifficultyColor = (difficulty?: string) => {
    // Default to Easy for the current dataset
    const diff = difficulty?.toLowerCase() || 'easy';
    switch (diff) {
      case 'hard':
        return 'bg-red-500';
      case 'medium':
        return 'bg-amber-500';
      case 'easy':
      default:
        return 'bg-green-500';
    }
  };

  // Search problems
  const searchProblems = React.useCallback(async (customQuery?: string) => {
    const queryToUse = customQuery || searchQuery;
    
    if (!queryToUse.trim()) {
      setSearchResults([]);
      return;
    }
    
    setSearchLoading(true);
    setError("");
    
    try {
      const res = await fetch(`${BACKEND_URL}/problems?query=${encodeURIComponent(queryToUse.trim())}`);
      if (!res.ok) throw new Error("Failed to search problems");
      const data = await res.json();
      
      if (data.problems && data.problems.length > 0) {
        setSearchResults(data.problems);
      } else {
        setSearchResults([]);
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to search problems");
      }
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  }, [searchQuery]);

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery.trim()) {
        searchProblems();
      } else {
        setSearchResults([]);
      }
    }, 300); // 300ms delay for debouncing

    return () => clearTimeout(timeoutId);
  }, [searchQuery, searchProblems]);

  // Fetch problems on component mount
  useEffect(() => {
    fetchProblems();
  }, []);

  // Fetch problems from backend
  const fetchProblems = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/problems`);
      if (!res.ok) throw new Error("Failed to fetch problems");
      const data = await res.json();
      setProblems(data.problems);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to fetch problems");
      }
    }
  };

  // Fetch problem details
  const fetchProblemDetails = async (problemId: string) => {
    setProblemLoading(true);
    try {
      const res = await fetch(`${BACKEND_URL}/problems/${problemId}`);
      if (!res.ok) throw new Error("Failed to fetch problem details");
      const data = await res.json();
      setSelectedProblem(data.problem);
      
      // Initialize code template based on problem
      setCode(getCodeTemplate(data.problem.title, codeLanguage));
      
      // Reset analysis
      setResult(null);
      setShowInsights(false);
      setActiveView('problem');
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to fetch problem details");
      }
    } finally {
      setProblemLoading(false);
    }
  };

  // Get code template based on problem title and selected language
  const getCodeTemplate = (title: string, language: string) => {
    if (language === 'javascript') {
      switch (title) {
        case "Two Sum":
          return `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Your solution here
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}`;
        default:
          return `/**
 * Solution for "${title}"
 */
function solution() {
  // Your code here
  
}`;
      }
    } else if (language === 'python') {
      switch (title) {
        case 'Two Sum':
          return `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        # Your solution here
        for i in range(len(nums)):
            for j in range(i + 1, len(nums)):
                if nums[i] + nums[j] == target:
                    return [i, j]
        return []`;
        default:
          return `# Solution for "${title}"
def solution():
    # Your code here
    pass`;
      }
    } else {
      return `// Solution for "${title}" in ${language}
// Write your code here
`;
    }
  };

  // Handle code language change
  const handleLanguageChange = (language: string) => {
    setCodeLanguage(language);
    if (selectedProblem) {
      setCode(getCodeTemplate(selectedProblem.title, language));
    }
  };

  // Handle problem selection
  const handleProblemSelect = (problem: Problem) => {
    fetchProblemDetails(problem.id);
  };

  // Handle code submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!selectedProblem) {
      setError("Please select a problem first");
      return;
    }
    
    if (!code || code.trim() === "") {
      setError("Please enter your code before submitting for analysis");
      return;
    }
    
    if (code.trim().length < 10) {
      setError("Please provide a more complete code solution for analysis");
      return;
    }
    
    setLoading(true);
    setError("");
    setResult(null);
    setShowInsights(false);
    
    try {
      console.log("Submitting code for analysis:", {
        problem: selectedProblem.title,
        codeLength: code.length,
        language: codeLanguage
      });
      
      const res = await fetch(`${BACKEND_URL}/analyzeCode`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          user_id: userId, 
          problem_id: String(selectedProblem.id), // Ensure problem_id is a string
          code: code.trim()
        }),
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to analyze code");
      }
      
      const data = await res.json();
      console.log("AI Analysis result:", data);
      
      // Check if the analysis was successful
      if (data.error) {
        throw new Error(data.error);
      }
      
      setResult(data);
      setShowInsights(true);
      setActiveView('insights');
      
      // XP awards have been disabled
      
    } catch (err) {
      console.error("Code analysis error:", err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to analyze code. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Format related topics into an array
  const formatRelatedTopics = (topics: string) => {
    if (!topics) return [];
    return topics.split(',').map(topic => topic.trim());
  };

  // Format companies into an array
  const formatCompanies = (companies: string) => {
    if (!companies) return [];
    return companies.split(',').map(company => company.trim());
  };
  
  // Handle next problem
  const goToNextProblem = (problemName: string) => {
    // Set the search query to the problem name
    setSearchQuery(problemName);
    // Search for the problem
    searchProblems(problemName);
    // Reset the view to search results
    setActiveView('problem');
    setShowInsights(false);
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Header with progress and streaks */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-100 text-blue-700 p-2 rounded-full">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm text-gray-500">Level {level}</div>
            <div className="flex items-center">
              <span className="font-bold mr-2">{xp} XP</span>
              <Progress value={75} className="w-32 h-2" />
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full">
            <Flame className="w-4 h-4 mr-1.5" />
            <span className="font-medium">{streak} day streak</span>
          </div>
          
          {/* Problem Search Dialog */}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex items-center">
                <Search className="w-4 h-4 mr-2" />
                Find Problems
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Search LeetCode Problems</DialogTitle>
                <DialogDescription>
                  Find problems by title or topic
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <div className="mb-4">
                  <Input
                    placeholder="Type to search problems live..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full"
                  />
                  {searchLoading && (
                    <div className="flex items-center justify-center mt-2">
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      <span className="text-sm text-gray-500">Searching...</span>
                    </div>
                  )}
                </div>
                
                <ScrollArea className="h-[300px] border rounded-md">
                  {searchResults.length > 0 ? (
                    searchResults.map((problem) => (
                      <div 
                        key={problem.id}
                        className="p-3 border-b hover:bg-slate-50 cursor-pointer"
                        onClick={() => {
                          handleProblemSelect(problem);
                        }}
                      >
                        <div className="font-medium">{problem.title}</div>
                        <div className="flex items-center flex-wrap gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {problem.acceptance_rate} Acceptance
                          </Badge>
                          <Badge className={`${getDifficultyColor()} text-xs`}>
                            Easy
                          </Badge>
                          {problem.companies && (
                            <span className="text-xs text-gray-500">
                              Asked by: {problem.companies.split(',')[0]}
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <>
                      {searchQuery && !searchLoading ? (
                        <div className="p-4 text-center text-gray-500">
                          No results found for "{searchQuery}". Try a different search term.
                        </div>
                      ) : !searchLoading ? (
                        <div className="p-4 text-center text-gray-500">
                          Search for problems to begin
                        </div>
                      ) : (
                        <div className="p-4 text-center">
                          <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                        </div>
                      )}
                    </>
                  )}
                </ScrollArea>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      
      {/* Main Content Area with Tabs */}
      <Card className="mb-6">
        <CardHeader className="pb-3 border-b">
          <div className="flex justify-between items-center">
            <div>
              {problemLoading ? (
                <div className="flex items-center">
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Loading problem...
                </div>
              ) : selectedProblem ? (
                <>
                  <CardTitle className="flex items-center">
                    {selectedProblem.title}
                    {selectedProblem.asked_by_faang === "True" && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Badge className="ml-2 bg-blue-500">FAANG</Badge>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>This problem is frequently asked by FAANG companies</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                  </CardTitle>
                  <div className="flex space-x-2 mt-1">
                    <Badge variant="outline">
                      Acceptance: {selectedProblem.acceptance_rate}
                    </Badge>
                    <Badge className={getDifficultyColor()}>Easy</Badge>
                  </div>
                </>
              ) : (
                <>
                  <CardTitle>Select a Problem</CardTitle>
                  <CardDescription>
                    Use the "Find Problems" button to search for a LeetCode problem
                  </CardDescription>
                </>
              )}
            </div>
            
            {selectedProblem && (
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open(selectedProblem.url, "_blank")}
                >
                  <Book className="w-4 h-4 mr-1" />
                  LeetCode
                </Button>
              </div>
            )}
          </div>
          
          {selectedProblem && (
            <Tabs value={activeView} className="mt-4" onValueChange={(value) => setActiveView(value as 'problem' | 'code' | 'insights')}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="problem" className="flex items-center justify-center">
                  <Tag className="w-4 h-4 mr-1.5" /> Problem
                </TabsTrigger>
                <TabsTrigger value="code" className="flex items-center justify-center">
                  <Code className="w-4 h-4 mr-1.5" /> Your Code
                </TabsTrigger>
                <TabsTrigger 
                  value="insights" 
                  disabled={!showInsights}
                  className="flex items-center justify-center"
                >
                  <Zap className="w-4 h-4 mr-1.5" /> AI Insights
                </TabsTrigger>
              </TabsList>
            </Tabs>
          )}
        </CardHeader>
        
        {selectedProblem && (
          <CardContent className="p-0">
            {/* Problem Tab */}
            {activeView === 'problem' && (
              <div className="p-6">
                <ProblemDisplay 
                  title={selectedProblem.title}
                  description={selectedProblem.description}
                  acceptance={selectedProblem.acceptance_rate}
                  difficulty={getDifficultyLabel(selectedProblem)}
                />
                
                {/* Problem Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                  <div className="bg-slate-50 p-3 rounded-md">
                    <div className="text-xs text-gray-500">Submissions</div>
                    <div className="font-medium">{selectedProblem.submissions || "N/A"}</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-md">
                    <div className="text-xs text-gray-500">Accepted</div>
                    <div className="font-medium">{selectedProblem.accepted || "N/A"}</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-md">
                    <div className="text-xs text-gray-500">Likes</div>
                    <div className="font-medium">{selectedProblem.likes || "0"}</div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-md">
                    <div className="text-xs text-gray-500">Dislikes</div>
                    <div className="font-medium">{selectedProblem.dislikes || "0"}</div>
                  </div>
                </div>
                
                {/* Tags and Companies */}
                <div className="mt-6">
                  <div className="text-sm font-medium mb-2">Related Topics</div>
                  <div className="flex flex-wrap gap-2">
                    {formatRelatedTopics(selectedProblem.related_topics).map((topic, index) => (
                      <Badge key={index} variant="secondary">{topic}</Badge>
                    ))}
                  </div>
                </div>
                
                {selectedProblem.companies && (
                  <div className="mt-6">
                    <div className="text-sm font-medium mb-2">Asked By</div>
                    <div className="flex flex-wrap gap-2">
                      {formatCompanies(selectedProblem.companies).map((company, index) => (
                        <Badge key={index} variant="outline" className="flex items-center">
                          <Building className="w-3 h-3 mr-1" /> {company}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="mt-6 text-center">
                  <Button onClick={() => setActiveView('code')} className="flex items-center">
                    Start Coding <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
            
            {/* Code Editor Tab */}
            {activeView === 'code' && (
              <div className="p-6">
                <div className="bg-slate-50 rounded-md border">
                  <div className="flex justify-between items-center px-4 py-2 border-b">
                    <Select
                      value={codeLanguage}
                      onValueChange={handleLanguageChange}
                    >
                      <SelectTrigger className="w-[180px] h-8 text-sm">
                        <SelectValue placeholder="Select Language" />
                      </SelectTrigger>
                      <SelectContent>
                        {LANGUAGE_OPTIONS.map(option => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button variant="ghost" size="sm">
                      <HardDrive className="w-4 h-4 mr-1.5" /> Upload File
                    </Button>
                  </div>
                  <textarea
                    className="w-full px-4 py-3 font-mono text-sm bg-transparent border-0 focus:ring-0 focus:outline-none min-h-[380px]"
                    placeholder="Write your code here..."
                    value={code}
                    onChange={e => setCode(e.target.value)}
                  />
                </div>
                
                <div className="mt-4 flex justify-between items-center">
                  <div className="flex space-x-2">
                    <Button variant="outline" className="flex items-center">
                      <Play className="w-4 h-4 mr-2" />
                      Run Code
                    </Button>
                    <Button 
                      onClick={handleSubmit} 
                      disabled={loading} 
                      className="flex items-center bg-green-600 hover:bg-green-700"
                    >
                      {loading ? (
                        <>
                          <RotateCw className="w-4 h-4 mr-2 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <BrainCircuit className="w-4 h-4 mr-2" />
                          Analyze with AI
                        </>
                      )}
                    </Button>
                  </div>
                  {error && <div className="text-red-600">{error}</div>}
                </div>
              </div>
            )}
            
            {/* Insights Tab */}
            {activeView === 'insights' && result && (
              <div className="p-6">
                <ScrollArea className="h-[500px] pr-4">
                  {/* AI Status Indicator */}
                  <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                    <div className="flex items-center">
                      {result.error ? (
                        <>
                          <XCircle className="w-4 h-4 text-red-600 mr-2" />
                          <span className="text-sm text-red-800 font-medium">
                            Analysis Failed: {result.error}
                          </span>
                        </>
                      ) : result.complexity.includes("incomplete") || result.style.includes("Incomplete") ? (
                        <>
                          <Flame className="w-4 h-4 text-amber-600 mr-2" />
                          <span className="text-sm text-amber-800 font-medium">
                            Incomplete Solution Analysis by ExaOne 3.5 32B
                          </span>
                        </>
                      ) : result.ai_generated ? (
                        <>
                          <BrainCircuit className="w-4 h-4 text-blue-600 mr-2" />
                          <span className="text-sm text-blue-800 font-medium">
                            AI-Powered Analysis by ExaOne 3.5 32B
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-orange-600 mr-2" />
                          <span className="text-sm text-orange-800 font-medium">
                            Fallback Analysis (AI unavailable)
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <Tabs defaultValue="complexity">
                    <TabsList className="grid grid-cols-7 mb-4">
                      <TabsTrigger value="complexity">Complexity</TabsTrigger>
                      <TabsTrigger value="style">Approach</TabsTrigger>
                      <TabsTrigger value="correctness">Correctness</TabsTrigger>
                      <TabsTrigger value="suggestion">Suggestions</TabsTrigger>
                      <TabsTrigger value="ast">Code Structure</TabsTrigger>
                      <TabsTrigger value="videos">Visualizations</TabsTrigger>
                      <TabsTrigger value="lesson">Details</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="complexity" className="p-4 bg-slate-50 rounded-md">
                      <h3 className="font-medium mb-2">Time & Space Analysis</h3>
                      {result.error ? (
                        <div className="bg-red-50 p-3 rounded-md border border-red-200">
                          <div className="text-sm text-red-800">
                            <XCircle className="w-4 h-4 inline-block mr-1" />
                            Cannot analyze incomplete code
                          </div>
                          <p className="mt-1 text-gray-700">{result.suggestion}</p>
                        </div>
                      ) : (
                        <>
                          <div className="flex space-x-4">
                            <div className="bg-white p-3 rounded-md border flex-1">
                              <div className="text-sm text-gray-500">Time Complexity</div>
                              <div className="font-mono font-medium text-lg">{result.complexity}</div>
                            </div>
                            <div className="bg-white p-3 rounded-md border flex-1">
                              <div className="text-sm text-gray-500">Space Complexity</div>
                              <div className="font-mono font-medium text-lg">{result.space_complexity || "O(1)"}</div>
                            </div>
                          </div>
                          {result.ai_generated && (
                            <p className="mt-3 text-sm text-gray-600">
                              Analysis based on your actual code structure and algorithmic approach.
                            </p>
                          )}
                        </>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="style" className="p-4 bg-slate-50 rounded-md">
                      <h3 className="font-medium mb-2">Your Coding Approach</h3>
                      {result.error ? (
                        <div className="bg-red-50 p-3 rounded-md border border-red-200">
                          <div className="text-sm text-red-800">
                            <XCircle className="w-4 h-4 inline-block mr-1" />
                            Style analysis unavailable
                          </div>
                          <p className="mt-1 text-gray-700">Please provide a complete solution to analyze the coding style.</p>
                        </div>
                      ) : (
                        <>
                          <div className="bg-white p-3 rounded-md border mb-3">
                            <div className="text-sm text-gray-500">Identified Pattern</div>
                            <div className="font-medium">{result.style}</div>
                          </div>
                          
                          {result.code_quality && (
                            <div className="bg-white p-3 rounded-md border mb-3">
                              <div className="text-sm text-gray-500">Code Quality</div>
                              <div className="font-medium">{result.code_quality}</div>
                            </div>
                          )}
                          
                          {result.edge_cases && (
                            <div className="bg-white p-3 rounded-md border mb-3">
                              <div className="text-sm text-gray-500">Edge Case Handling</div>
                              <div className="font-medium">{result.edge_cases}</div>
                            </div>
                          )}
                          
                          {result.ai_generated && (
                            <p className="text-sm text-gray-600">
                              This analysis is based on the actual patterns and structures detected in your code.
                            </p>
                          )}
                        </>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="correctness" className="p-4 bg-slate-50 rounded-md">
                      <h3 className="font-medium mb-2">Solution Correctness</h3>
                      {result.error ? (
                        <div className="bg-red-50 p-3 rounded-md border border-red-200">
                          <div className="text-sm text-red-800">
                            <XCircle className="w-4 h-4 inline-block mr-1" />
                            Correctness analysis unavailable
                          </div>
                          <p className="mt-1 text-gray-700">Please provide a complete solution to analyze correctness.</p>
                        </div>
                      ) : (
                        <>
                          <div className="bg-white p-3 rounded-md border mb-3">
                            <div className="text-sm text-gray-500">Correctness Assessment</div>
                            <div className="font-medium flex items-center">
                              {result.correctness === "Yes" ? (
                                <><CheckCircle className="w-4 h-4 text-green-500 mr-2" /> Correct Solution</>
                              ) : result.correctness === "Partial" ? (
                                <><Flame className="w-4 h-4 text-amber-500 mr-2" /> Partially Correct</>
                              ) : (
                                <><XCircle className="w-4 h-4 text-red-500 mr-2" /> Incorrect or Incomplete</>
                              )}
                            </div>
                          </div>
                          
                          {result.edge_cases && (
                            <div className="bg-white p-3 rounded-md border mb-3">
                              <div className="text-sm text-gray-500">Edge Cases</div>
                              <div className="mt-1">{result.edge_cases}</div>
                            </div>
                          )}
                          
                          {result.detailed_analysis && (
                            <div className="bg-white p-3 rounded-md border mb-3">
                              <div className="text-sm text-gray-500">Detailed Reasoning</div>
                              <div className="mt-1 text-sm">{result.detailed_analysis.substring(0, 200)}...</div>
                            </div>
                          )}
                          
                          {result.ai_generated && (
                            <p className="text-sm text-gray-600 mt-3">
                              This correctness analysis is based on AI evaluation of your solution against known constraints and test cases.
                            </p>
                          )}
                        </>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="suggestion" className="p-4 bg-slate-50 rounded-md">
                      <h3 className="font-medium mb-3">Optimization Tips</h3>
                      {result.error ? (
                        <div className="bg-red-50 p-3 rounded-md border border-red-200 mb-3">
                          <div className="text-sm text-red-800">
                            <XCircle className="w-4 h-4 inline-block mr-1" />
                            Cannot provide optimization tips
                          </div>
                          <p className="mt-1 text-gray-700">{result.suggestion}</p>
                        </div>
                      ) : (
                        <>
                          <div className="bg-white p-3 rounded-md border mb-3">
                            <p className="text-gray-800">{result.suggestion}</p>
                          </div>
                          {result.ai_generated && (
                            <p className="text-sm text-gray-600 mb-3">
                              These suggestions are tailored to your specific code implementation.
                            </p>
                          )}
                        </>
                      )}
                      
                      <h3 className="font-medium mt-4 mb-2">Recommended Next Problem</h3>
                      <div className="bg-white p-3 rounded-md border flex items-center justify-between">
                        <div>
                          <div className="font-medium">{result.nextProblem}</div>
                          <div className="text-sm text-gray-500">Medium Difficulty</div>
                        </div>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => goToNextProblem(result.nextProblem)}
                        >
                          View Problem
                        </Button>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="ast" className="p-4 bg-slate-50 rounded-md">
                      <h3 className="font-medium mb-2">Code Structure Analysis</h3>
                      {result.error ? (
                        <div className="bg-red-50 p-3 rounded-md border border-red-200">
                          <div className="text-sm text-red-800">
                            <XCircle className="w-4 h-4 inline-block mr-1" />
                            Structure analysis unavailable
                          </div>
                          <p className="mt-1 text-gray-700">Please provide a complete solution to analyze the code structure.</p>
                        </div>
                      ) : result.ast_metrics ? (
                        <ASTAnalysisDisplay astMetrics={result.ast_metrics} />
                      ) : (
                        <div className="bg-amber-50 p-3 rounded-md border border-amber-200">
                          <div className="text-sm text-amber-800">
                            <Flame className="w-4 h-4 inline-block mr-1" />
                            Structure analysis not available
                          </div>
                          <p className="mt-1 text-gray-700">AST analysis is only available when AI analysis is successful.</p>
                        </div>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="videos" className="p-4 bg-slate-50 rounded-md">
                      <h3 className="font-medium mb-2">Algorithm Visualizations</h3>
                      <p className="text-muted-foreground mb-4">
                        Watch these visual explanations to better understand the key algorithms relevant to this problem.
                      </p>
                      
                      <div className="space-y-4">
                        {/* Filter videos relevant to the current problem */}
                        <AlgorithmVideoList 
                          videos={getRelevantVideos(selectedProblem)}
                          title="Recommended Visualizations"
                          description="These algorithm visualizations will help you solve this problem"
                        />
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="lesson" className="p-4 bg-slate-50 rounded-md">
                      {result.ai_generated ? (
                        <div>
                          <h3 className="font-medium mb-3">AI-Generated Code Analysis</h3>
                          <div className="bg-white p-4 rounded-md border">
                            {result.error ? (
                              <div className="space-y-3">
                                <div className="p-3 bg-red-50 border border-red-200 rounded-md mb-3">
                                  <p className="text-sm text-red-800 font-medium">
                                    {result.error}
                                  </p>
                                </div>
                                <p className="text-gray-800">{result.detailed_analysis}</p>
                              </div>
                            ) : result.detailed_analysis ? (
                              <div className="space-y-3">
                                <p className="text-gray-800">{result.detailed_analysis}</p>
                                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                                  <p className="text-sm text-blue-800">
                                    This detailed analysis was generated by AI based on your specific code structure and approach.
                                  </p>
                                </div>
                              </div>
                            ) : (
                              <p className="text-gray-600">
                                The AI has provided insights in the tabs above. This analysis is tailored to your specific coding approach and solution.
                              </p>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div>
                          <h3 className="font-medium mb-3">Algorithm Optimization Guide</h3>
                          <div className="bg-white p-4 rounded-md border">
                            <p className="mb-3">
                              For the Two Sum problem, you can optimize your solution using a hash map (object in JavaScript):
                            </p>
                            <pre className="bg-slate-100 p-3 rounded text-sm font-mono mb-3">
{`function twoSum(nums, target) {
  const seen = {};
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (complement in seen) {
      return [seen[complement], i];
    }
    seen[nums[i]] = i;
  }
  return [];
}`}
                            </pre>
                            <p className="text-sm text-gray-600">
                              This reduces time complexity from O(n²) to O(n) by trading space for speed.
                              For each number, we check if its complement exists in our hash map.
                            </p>
                            <div className="mt-4 p-3 bg-orange-50 border border-orange-200 rounded-md">
                              <p className="text-sm text-orange-800">
                                This is a general optimization guide. Connect AI for personalized analysis.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                
                  {/* Gamification Footer - Only show for complete/correct solutions */}
                  {result && !result.error && !result.complexity.includes("incomplete") && 
                   !result.style.includes("Incomplete") && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-100 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                          <div className="bg-green-100 text-green-600 p-2 rounded-full">
                            <CheckCircle className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-sm text-gray-500">Solution looks good!</div>
                            <div className="font-medium">Ready for the next challenge</div>
                          </div>
                        </div>
                        
                        <Button onClick={() => goToNextProblem("Two Sum")} className="flex items-center">
                          Find Next Problem
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  {/* Show improvement suggestions for incomplete solutions */}
                  {result && (result.error || result.complexity.includes("incomplete") || 
                   result.style.includes("Incomplete")) && (
                    <div className="mt-6 p-4 bg-amber-50 border border-amber-100 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                          <div className="bg-amber-100 text-amber-600 p-2 rounded-full">
                            <Flame className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-sm text-gray-500">Keep working on this problem</div>
                            <div className="font-medium text-amber-800">Your solution is incomplete</div>
                          </div>
                        </div>
                        
                        <Button variant="outline" onClick={() => setActiveView('code')} className="flex items-center">
                          Back to Code
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </ScrollArea>
              </div>
            )}
          </CardContent>
        )}
      </Card>
      
      {/* Mini Lessons Section */}
      <div className="mt-10 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Visual Algorithm Lessons</h2>
          <Button variant="outline" size="sm">
            View All <ChevronRight className="ml-1 w-4 h-4" />
          </Button>
        </div>

        <AlgorithmVideoList 
          videos={mockVideos} 
          title=""
          description=""
        />
      </div>
    </div>
  );
}

export default Practice;