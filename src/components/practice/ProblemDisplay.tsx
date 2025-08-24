import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChevronRight, Info } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ProblemDisplayProps {
  title: string;
  description: string;
  acceptance: string;
  difficulty: string;
}

const ProblemDisplay = ({ 
  title, 
  description, 
  acceptance, 
  difficulty 
}: ProblemDisplayProps) => {
  
  // Function to process the problem description and format it properly
  const formatDescription = (description: string) => {
    // Parse and format code examples, constraints, and sections
    const sections = description.split(/Example \d+:/g);
    
    if (sections.length === 1) {
      // No examples found, just return the formatted description
      return (
        <div className="problem-description">
          {formatContent(description)}
        </div>
      );
    }
    
    // First section is the problem statement
    const problemStatement = sections[0];
    
    // Process remaining sections as examples
    const examples = [];
    
    for (let i = 1; i < sections.length; i++) {
      examples.push(
        <div key={i} className="example-section mb-6">
          <div className="text-sm font-medium text-primary mb-2">Example {i}:</div>
          {formatContent(sections[i])}
        </div>
      );
    }
    
    return (
      <>
        <div className="problem-statement mb-6">
          {formatContent(problemStatement)}
        </div>
        
        {examples}
        
        {/* Extract constraints if present */}
        {description.includes("Constraints:") && (
          <div className="constraints-section">
            <div className="text-sm font-medium text-primary mb-2">Constraints:</div>
            {formatConstraints(description)}
          </div>
        )}
      </>
    );
  };
  
  // Helper to format content with proper code blocks
  const formatContent = (content: string) => {
    // Replace code blocks with proper formatting
    const parts = content.split(/(`[^`]+`)/g);
    
    return (
      <div>
        {parts.map((part, index) => {
          if (part.startsWith('`') && part.endsWith('`')) {
            // This is inline code
            return (
              <code 
                key={index} 
                className="px-1 py-0.5 rounded bg-slate-100 font-mono text-sm"
              >
                {part.substring(1, part.length - 1)}
              </code>
            );
          }
          
          // Check for code blocks with array notation
          if (part.includes('[') && part.includes(']') && 
             (part.includes('nums =') || part.includes('target =') || part.includes('= ['))) {
            // Extract array parts using regex
            const extractedPart = part.replace(/.*?(\[.*?\]).*?/gs, '$1');
            if (extractedPart !== part) {
              return (
                <div key={index} className="my-2">
                  {part.split(extractedPart).map((textPart, textIndex) => (
                    <React.Fragment key={textIndex}>
                      {textPart}
                      {textIndex === 0 && (
                        <code className="px-2 py-1 rounded bg-slate-100 font-mono text-sm whitespace-pre">
                          {extractedPart}
                        </code>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              );
            }
          }
          
          // Replace input/output blocks with formatted versions
          const lines = part.split('\n').map((line, i) => {
            if (line.trim().startsWith('Input:')) {
              const inputContent = line.replace('Input:', '').trim();
              return (
                <div key={i} className="my-2 p-2 bg-blue-50 border border-blue-100 rounded-md">
                  <div className="flex items-center mb-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2"></div>
                    <span className="font-medium text-blue-700">Input</span>
                  </div>
                  <code className="block px-3 py-2 rounded bg-white font-mono text-sm">
                    {inputContent}
                  </code>
                </div>
              );
            }
            
            if (line.trim().startsWith('Output:')) {
              const outputContent = line.replace('Output:', '').trim();
              return (
                <div key={i} className="my-2 p-2 bg-green-50 border border-green-100 rounded-md">
                  <div className="flex items-center mb-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 mr-2"></div>
                    <span className="font-medium text-green-700">Output</span>
                  </div>
                  <code className="block px-3 py-2 rounded bg-white font-mono text-sm">
                    {outputContent}
                  </code>
                </div>
              );
            }
            
            if (line.trim().startsWith('Explanation:')) {
              const explanation = line.replace('Explanation:', '').trim();
              return (
                <div key={i} className="my-2 p-2 bg-amber-50 border border-amber-100 rounded-md">
                  <div className="flex items-center mb-1">
                    <Info className="w-3 h-3 text-amber-600 mr-2" />
                    <span className="font-medium text-amber-700">Explanation</span>
                  </div>
                  <p className="text-sm text-gray-700">{explanation}</p>
                </div>
              );
            }
            
            // Handle code segments that might be function calls
            if (line.includes('(') && line.includes(')') && !line.includes('if') && !line.includes('for')) {
              const functionParts = line.split(/(\w+\(.*?\))/g);
              return (
                <p key={i} className="my-1">
                  {functionParts.map((part, partIndex) => {
                    if (part.match(/\w+\(.*?\)/)) {
                      return (
                        <code key={partIndex} className="px-1 py-0.5 rounded bg-slate-100 font-mono text-sm">
                          {part}
                        </code>
                      );
                    }
                    return part;
                  })}
                </p>
              );
            }
            
            return <p key={i} className="my-1">{line}</p>;
          });
          
          return <div key={index}>{lines}</div>;
        })}
      </div>
    );
  };
  
  // Extract and format constraints section
  const formatConstraints = (description: string) => {
    const constraintsMatch = description.match(/Constraints:([\s\S]+?)(?:\n\n|$)/);
    
    if (!constraintsMatch || !constraintsMatch[1]) {
      return null;
    }
    
    const constraints = constraintsMatch[1].trim().split('\n');
    
    return (
      <div className="mt-4 p-3 bg-slate-50 border border-slate-200 rounded-md">
        <div className="text-sm font-medium text-slate-700 mb-2 flex items-center">
          <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-2"></div>
          Constraints
        </div>
        <ul className="space-y-2 text-sm">
          {constraints.map((constraint, index) => (
            <li key={index} className="flex items-start">
              <div className="mt-1 mr-2 text-purple-500">•</div>
              <code className="font-mono text-xs px-2 py-1 bg-white border border-slate-200 rounded-md">
                {constraint.trim()}
              </code>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  
  // Render difficulty badge with appropriate color
  const renderDifficultyBadge = (difficulty: string) => {
    const lowerDifficulty = difficulty.toLowerCase();
    if (lowerDifficulty === "easy") {
      return <Badge className="bg-green-500 hover:bg-green-600">{difficulty}</Badge>;
    } else if (lowerDifficulty === "medium") {
      return <Badge className="bg-amber-500 hover:bg-amber-600">{difficulty}</Badge>;
    } else {
      return <Badge className="bg-red-500 hover:bg-red-600">{difficulty}</Badge>;
    }
  };
  
  // Parse the problem statement to determine if it has examples
  const hasExamples = description.includes("Example");
  
  // Extract code patterns for syntax highlighting
  const extractCodePatterns = (text: string) => {
    // Look for specific code patterns like array declarations or function signatures
    const arrayPattern = /\[([^\]]+)\]/g;
    const functionPattern = /\b(function|class|def)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g;
    
    let result = text;
    
    // Replace array patterns
    result = result.replace(arrayPattern, '<span class="text-purple-600">[$1]</span>');
    
    // Replace function patterns
    result = result.replace(functionPattern, '<span class="text-blue-600">$1</span> <span class="text-green-600">$2</span>(');
    
    return result;
  };

  return (
    <div className="problem-display">
      <Card className="border-slate-200 shadow-sm mb-4">
        <CardContent className="p-0">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full bg-slate-50 border-b rounded-t-lg rounded-b-none px-4 pt-2">
              <TabsTrigger value="description" className="text-sm">Description</TabsTrigger>
              {hasExamples && <TabsTrigger value="examples" className="text-sm">Examples</TabsTrigger>}
              <TabsTrigger value="approach" className="text-sm">Approach</TabsTrigger>
            </TabsList>
            
            <div className="p-4">
              <TabsContent value="description" className="m-0">
                <ScrollArea className="h-[400px] pr-4">
                  <div className="prose prose-sm max-w-none">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold m-0">{title}</h3>
                        {renderDifficultyBadge(difficulty)}
                      </div>
                      <Badge variant="outline">
                        Acceptance: {acceptance}
                      </Badge>
                    </div>
                    <Separator className="my-3" />
                    
                    {/* Problem statement only */}
                    <div className="problem-statement">
                      {formatContent(description.split(/Example \d+:/)[0])}
                    </div>
                    
                    {/* Constraints if available */}
                    {description.includes("Constraints:") && (
                      formatConstraints(description)
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>
              
              {hasExamples && (
                <TabsContent value="examples" className="m-0">
                  <ScrollArea className="h-[400px] pr-4">
                    <div className="space-y-4">
                      {/* Extract and display examples */}
                      {description.split(/Example \d+:/).slice(1).map((example, index) => (
                        <div key={index} className="example-container border border-slate-200 rounded-md overflow-hidden">
                          <div className="bg-slate-50 px-3 py-2 border-b border-slate-200">
                            <div className="font-medium flex items-center">
                              <span className="bg-blue-100 text-blue-800 w-5 h-5 rounded-full flex items-center justify-center text-xs mr-2">
                                {index + 1}
                              </span>
                              Example {index + 1}
                            </div>
                          </div>
                          <div className="p-3">
                            {formatContent(example)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>
              )}
              
              <TabsContent value="approach" className="m-0">
                <ScrollArea className="h-[400px] pr-4">
                  <div className="p-3 bg-blue-50 border border-blue-100 rounded-md mb-4">
                    <div className="text-sm text-blue-700">
                      Hints and approaches will be available after you submit a solution.
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="text-lg font-medium">Common approaches for this problem type:</h4>
                    <div className="space-y-2">
                      {title.toLowerCase().includes("two sum") ? (
                        <>
                          <div className="p-3 border rounded-md hover:bg-slate-50 cursor-pointer transition-colors">
                            <div className="flex items-center">
                              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-700 mr-3">1</div>
                              <div>
                                <div className="font-medium">Brute Force</div>
                                <div className="text-sm text-gray-500">O(n²) time, O(1) space</div>
                              </div>
                              <ChevronRight className="w-4 h-4 ml-auto text-gray-400" />
                            </div>
                          </div>
                          
                          <div className="p-3 border rounded-md hover:bg-slate-50 cursor-pointer transition-colors">
                            <div className="flex items-center">
                              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 mr-3">2</div>
                              <div>
                                <div className="font-medium">Hash Map</div>
                                <div className="text-sm text-gray-500">O(n) time, O(n) space</div>
                              </div>
                              <ChevronRight className="w-4 h-4 ml-auto text-gray-400" />
                            </div>
                          </div>
                          
                          <div className="p-3 border rounded-md hover:bg-slate-50 cursor-pointer transition-colors">
                            <div className="flex items-center">
                              <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center text-purple-700 mr-3">3</div>
                              <div>
                                <div className="font-medium">Two Pointers (sorted)</div>
                                <div className="text-sm text-gray-500">O(n log n) time, O(1) space</div>
                              </div>
                              <ChevronRight className="w-4 h-4 ml-auto text-gray-400" />
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="text-sm text-gray-500">
                          Select an approach after analyzing the problem requirements.
                        </div>
                      )}
                    </div>
                  </div>
                </ScrollArea>
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProblemDisplay;
