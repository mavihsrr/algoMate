/**
 * Utility function to match problems with relevant algorithm videos
 * 
 * This is extracted from the Practice.tsx file to make it reusable
 * and testable across the application.
 */

import { VideoContent } from "@/components/videos/VideoExplanation";
import mockVideos from "@/components/videos/mockData";

// Problem interface matching the structure in Practice.tsx
interface Problem {
  id: string;
  title: string;
  description: string;
  related_topics?: string;
  [key: string]: unknown; // Allow other properties
}

/**
 * Maps problems to relevant algorithm videos based on title and topics
 * @param problem The problem to find relevant videos for
 * @returns Array of relevant VideoContent objects
 */
export const getRelevantVideos = (problem: Problem | null): VideoContent[] => {
  if (!problem) return mockVideos;
  
  const title = problem.title?.toLowerCase() || '';
  const relatedTopics = problem.related_topics?.toLowerCase() || '';
  
  // Define mappings between problem keywords and algorithm videos
  const problemToAlgorithmMap: Record<string, string[]> = {
    // Problems related to two pointers
    'two sum': ['two_pointers'],
    'pair': ['two_pointers'],
    'palindrome': ['two_pointers'],
    'reverse': ['two_pointers'],
    
    // Problems related to sliding window
    'substring': ['sliding_window'],
    'subarray': ['sliding_window', 'dynamic_programming'],
    'consecutive': ['sliding_window'],
    'window': ['sliding_window'],
    
    // Problems related to binary search
    'search': ['binary_search'],
    'rotated': ['binary_search'],
    'sorted array': ['binary_search'],
    'find in': ['binary_search'],
    
    // Problems related to dynamic programming
    'maximum': ['dynamic_programming'],
    'minimum': ['dynamic_programming'],
    'optimal': ['dynamic_programming'],
    'fibonacci': ['dynamic_programming'],
    'paths': ['dynamic_programming'],
    'coin': ['dynamic_programming'],
    'knapsack': ['dynamic_programming']
  };
  
  // Check if problem keywords match any in our mapping
  const relevantAlgorithms = new Set<string>();
  
  Object.entries(problemToAlgorithmMap).forEach(([keyword, algorithms]) => {
    if (title.includes(keyword) || relatedTopics.includes(keyword)) {
      algorithms.forEach(algo => relevantAlgorithms.add(algo));
    }
  });
  
  // If we found matches, filter videos accordingly
  if (relevantAlgorithms.size > 0) {
    return mockVideos.filter(video => relevantAlgorithms.has(video.id));
  }
  
  // If no direct matches but topics are available, try to match from topics
  if (relatedTopics.includes('array')) {
    return mockVideos.filter(video => ['two_pointers', 'sliding_window', 'binary_search'].includes(video.id));
  }
  
  if (relatedTopics.includes('string')) {
    return mockVideos.filter(video => ['sliding_window', 'dynamic_programming'].includes(video.id));
  }
  
  // Default: return all videos if no match found
  return mockVideos;
};
