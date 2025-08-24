import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MiniLessonCard from "@/components/lessons/MiniLessonCard";
import MiniLesson, { LessonContent } from "@/components/lessons/MiniLesson";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Bookmark, Clock } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

// Mock data - in a real app, this would come from an API
const mockLessons: LessonContent[] = [
  {
    id: "hash-map-patterns",
    title: "Hash Map Patterns",
    description: "Learn essential hash map techniques for solving coding problems",
    pages: [
      {
        id: "intro",
        type: "explanation",
        content: `
          <h2>Introduction to Hash Maps</h2>
          <p>Hash maps (or dictionaries) are powerful data structures that provide O(1) average-case lookup, insertion, and deletion operations.</p>
          <p>In this mini-lesson, we'll explore common patterns and techniques using hash maps to solve coding problems efficiently.</p>
        `
      },
      {
        id: "frequency-counting",
        type: "explanation",
        content: `
          <h2>Pattern 1: Frequency Counting</h2>
          <p>One of the most common uses of hash maps is counting the frequency of elements in a collection.</p>
          <p>This pattern is useful for problems involving:</p>
          <ul>
            <li>Finding duplicates</li>
            <li>Checking if two strings are anagrams</li>
            <li>Finding the most frequent element</li>
          </ul>
        `
      },
      {
        id: "frequency-code",
        type: "code",
        content: `
          <h3>Example: Counting Character Frequencies</h3>
          <p>Here's how to count character frequencies in a string:</p>
        `,
        codeSnippet: `// JavaScript/TypeScript
function countCharacters(str) {
  const charCount = {};
  
  for (const char of str) {
    charCount[char] = (charCount[char] || 0) + 1;
  }
  
  return charCount;
}

// Usage
const frequencies = countCharacters("programming");
console.log(frequencies);
// Output: { p: 1, r: 2, o: 1, g: 2, a: 1, m: 2, i: 1, n: 1 }
`
      },
      {
        id: "two-sum",
        type: "explanation",
        content: `
          <h2>Pattern 2: Two-Sum Pattern</h2>
          <p>The two-sum pattern uses a hash map to find pairs of elements that satisfy a condition.</p>
          <p>Instead of using nested loops (O(n²)), we can solve in O(n) time by storing previously seen values.</p>
        `
      },
      {
        id: "two-sum-code",
        type: "code",
        content: `
          <h3>Example: Two Sum Problem</h3>
          <p>Given an array of numbers and a target sum, find indices of two numbers that add up to the target:</p>
        `,
        codeSnippet: `// JavaScript/TypeScript
function twoSum(nums, target) {
  const seen = {};
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    
    if (complement in seen) {
      return [seen[complement], i];
    }
    
    seen[nums[i]] = i;
  }
  
  return null;
}

// Usage
const indices = twoSum([2, 7, 11, 15], 9);
console.log(indices); // Output: [0, 1]
`
      },
      {
        id: "quiz-1",
        type: "quiz",
        content: `<h3>Quick Check: Hash Map Operations</h3>
        <p>What is the average time complexity for looking up a key in a hash map?</p>`,
        quizOptions: [
          "O(n) - Linear time",
          "O(1) - Constant time",
          "O(log n) - Logarithmic time",
          "O(n²) - Quadratic time"
        ],
        quizAnswer: 1
      },
      {
        id: "quiz-2",
        type: "quiz",
        content: `<h3>Problem Solving</h3>
        <p>Which of the following problems is BEST solved using a hash map?</p>`,
        quizOptions: [
          "Finding the middle element of a linked list",
          "Checking if a string is a palindrome",
          "Determining if two strings are anagrams",
          "Sorting an array of integers"
        ],
        quizAnswer: 2
      },
      {
        id: "conclusion",
        type: "explanation",
        content: `
          <h2>Summary</h2>
          <p>In this mini-lesson, we've covered:</p>
          <ul>
            <li>Using hash maps for frequency counting</li>
            <li>The two-sum pattern for finding pairs</li>
            <li>How to apply these patterns in coding problems</li>
          </ul>
          <p>Hash maps are versatile data structures that can significantly improve the efficiency of your solutions.</p>
          <p>Practice applying these patterns to strengthen your problem-solving skills!</p>
        `
      }
    ]
  },
  {
    id: "binary-search",
    title: "Binary Search Fundamentals",
    description: "Master the binary search algorithm and its variations",
    pages: [
      {
        id: "intro",
        type: "explanation",
        content: `
          <h2>Introduction to Binary Search</h2>
          <p>Binary search is an efficient algorithm for finding an element in a sorted array.</p>
          <p>In this mini-lesson, we'll explore how binary search works and when to use it.</p>
        `
      },
      // Additional pages would be defined here in a real implementation
      {
        id: "conclusion",
        type: "explanation",
        content: `
          <h2>Summary</h2>
          <p>Binary search is a powerful technique that reduces the search space by half in each step.</p>
          <p>Remember to ensure your input is sorted before applying binary search!</p>
        `
      }
    ]
  },
  {
    id: "recursion-basics",
    title: "Recursion Fundamentals",
    description: "Learn to think recursively and solve problems using recursive techniques",
    pages: [
      {
        id: "intro",
        type: "explanation",
        content: `
          <h2>Introduction to Recursion</h2>
          <p>Recursion is a technique where a function calls itself to solve a smaller instance of the same problem.</p>
          <p>In this mini-lesson, we'll explore recursion fundamentals and common patterns.</p>
        `
      },
      // Additional pages would be defined here in a real implementation
      {
        id: "conclusion",
        type: "explanation",
        content: `
          <h2>Summary</h2>
          <p>Recursion is a powerful problem-solving approach when a problem can be broken down into smaller, similar subproblems.</p>
          <p>Always remember to define your base case correctly to prevent infinite recursion!</p>
        `
      }
    ]
  }
];

// Mock user progress - in a real app, this would come from user data in an API
const mockUserProgress = {
  "hash-map-patterns": 66, // 66% complete
  "binary-search": 100,    // 100% complete
  "recursion-basics": 0     // Not started
};

const LessonsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [userProgress, setUserProgress] = useState(mockUserProgress);
  const [selectedLesson, setSelectedLesson] = useState<LessonContent | null>(null);
  
  useEffect(() => {
    if (id) {
      const lesson = mockLessons.find(lesson => lesson.id === id);
      if (lesson) {
        setSelectedLesson(lesson);
      } else {
        navigate("/lessons");
      }
    } else {
      setSelectedLesson(null);
    }
  }, [id, navigate]);
  
  const handleLessonComplete = (lessonId: string) => {
    setUserProgress({
      ...userProgress,
      [lessonId]: 100
    });
    
    toast({
      title: "Lesson completed!",
      description: "Great job completing this mini-lesson.",
    });
    
    navigate("/lessons");
  };
  
  if (selectedLesson) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Button
          variant="ghost"
          className="mb-6"
          onClick={() => navigate("/lessons")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Lessons
        </Button>
        
        <MiniLesson 
          lesson={selectedLesson} 
          onComplete={() => handleLessonComplete(selectedLesson.id)}
        />
      </div>
    );
  }
  
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-semibold">Mini-Lessons</h1>
          <p className="text-muted-foreground mt-1">
            Quick, focused lessons to build your coding skills
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockLessons.map(lesson => (
          <MiniLessonCard
            key={lesson.id}
            id={lesson.id}
            title={lesson.title}
            category={lesson.description}
            progress={userProgress[lesson.id as keyof typeof userProgress] || 0}
            duration={lesson.pages.length}
            isCompleted={userProgress[lesson.id as keyof typeof userProgress] === 100}
          />
        ))}
      </div>
    </div>
  );
};

export default LessonsPage;
