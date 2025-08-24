import { useState } from "react";
import { Code, Clock, Zap, TrendingUp, Copy, ChevronRight, AlertCircle, CheckCircle, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SubmissionAnalysis = () => {
  const [selectedAttempt, setSelectedAttempt] = useState(2);
  
  const attempts = [
    {
      id: 1,
      runtime: "468ms",
      memory: "14.2MB",
      status: "accepted",
      complexity: "O(n²)",
      approach: "Brute Force"
    },
    {
      id: 2,
      runtime: "72ms",
      memory: "15.1MB", 
      status: "accepted",
      complexity: "O(n)",
      approach: "Hash Map"
    },
  ];

  const patterns = [
    {
      name: "Brute Force Tendency", 
      severity: "warning",
      description: "Often chooses nested loops as first approach",
      color: "bg-yellow-100 text-yellow-800 border-yellow-200"
    },
    {
      name: "Hash Map Mastery",
      severity: "success", 
      description: "Consistently applies O(1) lookups effectively",
      color: "bg-success/10 text-success border-success/20"
    },
    {
      name: "Edge Case Awareness",
      severity: "info",
      description: "Good at handling boundary conditions",
      color: "bg-blue-100 text-blue-800 border-blue-200"
    }
  ];

  const suggestions = [
    {
      title: "Try the Set approach",
      description: "Use a HashSet to check for complements in O(1) time",
      code: `for (int i = 0; i < nums.length; i++) {
    int complement = target - nums[i];
    if (set.contains(complement)) {
        return new int[]{map.get(complement), i};
    }
    set.add(nums[i]);
}`
    },
    {
      title: "Consider space-time tradeoff",
      description: "Your solution trades space for time efficiency - that's optimal here",
      code: null
    }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">Code Analysis</h1>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-secondary">Two Sum</span>
            <span className="text-muted">•</span>
            <span className="text-secondary">2 attempts</span>
            <span className="text-muted">•</span>
            <div className="flex items-center space-x-1">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-success font-medium">Performance improved</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Badge className="bg-success/10 text-success border-success/20">
            <CheckCircle className="w-3 h-3 mr-1" />
            Accepted
          </Badge>
          <Badge variant="outline">
            <Clock className="w-3 h-3 mr-1" />
            72ms
          </Badge>
          <Badge variant="outline">15.1MB</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Code */}
        <div className="space-y-6">
          {/* Code Editor */}
          <div className="card-elevated">
            <div className="p-4 border-b border-border">
              <Tabs value={selectedAttempt.toString()} onValueChange={(value) => setSelectedAttempt(parseInt(value))}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="1">Attempt 1</TabsTrigger>
                  <TabsTrigger value="2">Attempt 2</TabsTrigger>
                </TabsList>
                
                <TabsContent value="1" className="mt-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-secondary">Brute Force Approach</span>
                      <div className="flex space-x-2">
                        <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">O(n²)</Badge>
                        <Badge variant="outline">468ms</Badge>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="2" className="mt-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-secondary">Hash Map Approach</span>
                      <div className="flex space-x-2">
                        <Badge className="bg-success/10 text-success border-success/20">O(n)</Badge>
                        <Badge variant="outline">72ms</Badge>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            
            <div className="p-4">
              <div className="bg-slate-900 rounded-lg p-4 text-white font-mono text-sm">
                <div className="text-green-400 mb-2">// Optimized Hash Map Solution</div>
                <div className="space-y-1">
                  <div><span className="text-blue-400">public</span> <span className="text-blue-400">int</span>[] twoSum(<span className="text-blue-400">int</span>[] nums, <span className="text-blue-400">int</span> target) {'{'}
                  </div>
                  <div className="ml-4">Map&lt;<span className="text-blue-400">Integer</span>, <span className="text-blue-400">Integer</span>&gt; map = <span className="text-blue-400">new</span> HashMap&lt;&gt;();</div>
                  <div className="ml-4"><span className="text-blue-400">for</span> (<span className="text-blue-400">int</span> i = <span className="text-yellow-400">0</span>; i &lt; nums.length; i++) {'{'}</div>
                  <div className="ml-8"><span className="text-blue-400">int</span> complement = target - nums[i];</div>
                  <div className="ml-8"><span className="text-blue-400">if</span> (map.containsKey(complement)) {'{'}</div>
                  <div className="ml-12"><span className="text-blue-400">return</span> <span className="text-blue-400">new</span> <span className="text-blue-400">int</span>[]{'{'}map.get(complement), i{'}'};</div>
                  <div className="ml-8">{'}'}</div>
                  <div className="ml-8">map.put(nums[i], i);</div>
                  <div className="ml-4">{'}'}</div>
                  <div className="ml-4"><span className="text-blue-400">return</span> <span className="text-blue-400">new</span> <span className="text-blue-400">int</span>[<span className="text-yellow-400">0</span>];</div>
                  <div>{'}'}</div>
                </div>
              </div>
              
              <Button variant="outline" size="sm" className="mt-3">
                <Copy className="w-4 h-4 mr-2" />
                Copy Code
              </Button>
            </div>
          </div>
        </div>

        {/* Right Column: Analysis */}
        <div className="space-y-6">
          {/* Your Fingerprint */}
          <div className="card-elevated p-6">
            <h3 className="text-xl font-semibold text-primary mb-4">Your Fingerprint</h3>
            
            {/* Complexity Analysis */}
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-success/5 to-primary/5 rounded-lg p-4 border border-success/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-primary">Time Complexity</span>
                  <div className="flex items-center space-x-2">
                    <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Was: O(n²)</Badge>
                    <ChevronRight className="w-4 h-4 text-muted" />
                    <Badge className="bg-success/10 text-success border-success/20">Now: O(n)</Badge>
                  </div>
                </div>
                <p className="text-sm text-secondary">
                  Excellent improvement! You eliminated nested loops with hash map lookups.
                </p>
              </div>
              
              <div className="bg-skill/5 rounded-lg p-4 border border-skill/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-primary">Space Complexity</span>
                  <Badge className="bg-skill/10 text-skill border-skill/20">O(n)</Badge>
                </div>
                <p className="text-sm text-secondary">
                  Using additional space for the hash map - this is the optimal tradeoff.
                </p>
              </div>
            </div>
          </div>

          {/* Pattern Recognition */}
          <div className="card-elevated p-6">
            <h3 className="text-xl font-semibold text-primary mb-4">Pattern Analysis</h3>
            
            <div className="space-y-3">
              {patterns.map((pattern, index) => (
                <div key={index} className={`p-3 rounded-lg border ${pattern.color}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium">{pattern.name}</span>
                    {pattern.severity === 'success' && <CheckCircle className="w-4 h-4" />}
                    {pattern.severity === 'warning' && <AlertCircle className="w-4 h-4" />}
                    {pattern.severity === 'info' && <Target className="w-4 h-4" />}
                  </div>
                  <p className="text-xs opacity-90">{pattern.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="card-elevated p-6">
            <h3 className="text-xl font-semibold text-primary mb-4">AI Suggestions</h3>
            
            <div className="space-y-4">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <h4 className="font-medium text-primary mb-2">{suggestion.title}</h4>
                  <p className="text-sm text-secondary mb-3">{suggestion.description}</p>
                  
                  {suggestion.code && (
                    <div className="bg-slate-900 rounded p-3 text-white font-mono text-xs overflow-x-auto">
                      <pre>{suggestion.code}</pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps */}
          <div className="card-elevated p-6">
            <h3 className="text-xl font-semibold text-primary mb-4">Next Steps</h3>
            
            <div className="space-y-3">
              <Button className="w-full justify-start bg-primary hover:bg-primary/90">
                <Target className="w-4 h-4 mr-2" />
                Try "Three Sum" - Similar pattern
              </Button>
              
              <Button variant="outline" className="w-full justify-start">
                <Zap className="w-4 h-4 mr-2" />
                Watch 3-min Hash Map lesson
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Reflection Footer */}
      <div className="card-elevated p-4 mt-6">
        <div className="flex items-center justify-between">
          <span className="font-medium text-primary">What did you learn?</span>
          <div className="flex space-x-2">
            <Badge variant="outline" className="cursor-pointer hover:bg-success/10">Hash Maps</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-success/10">Time Complexity</Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-success/10">Space Tradeoffs</Badge>
            <Button variant="ghost" size="sm">Add reflection</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionAnalysis;