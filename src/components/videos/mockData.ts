import { VideoContent } from '@/components/videos/VideoExplanation';

// Mock video data - in a real app, this would come from the backend
export const mockVideos: VideoContent[] = [
  {
    id: "two_pointers",
    title: "Two Pointers Technique",
    description: "The two pointers technique is an efficient way to solve array problems by maintaining two pointers that traverse the array in a coordinated fashion. This approach is especially useful for problems involving searching pairs in a sorted array, detecting palindromes, or finding subarrays with specific properties. This visualization demonstrates how the technique works step by step.",
    videoUrl: "/videos/two_pointers.mp4",
    thumbnailUrl: "/videos/two_pointers_thumb.svg", // Using SVG thumbnail
    duration: 120,
    algorithmName: "Two Pointers",
    topics: ["Arrays", "Searching", "Optimization"]
  },
  {
    id: "sliding_window",
    title: "Sliding Window Technique",
    description: "The sliding window technique is a method for finding subarrays or substrings that satisfy certain conditions while maintaining linear time complexity. It involves creating a 'window' that expands or contracts as it moves through the array or string. This technique is ideal for problems involving consecutive elements, fixed-size subarrays, or finding the longest/shortest subarray with particular constraints.",
    videoUrl: "/videos/two_pointers.mp4", // Using two_pointers video as placeholder until sliding_window is generated
    thumbnailUrl: "/videos/sliding_window_thumb.svg", // Using SVG thumbnail
    duration: 150,
    algorithmName: "Sliding Window",
    topics: ["Arrays", "Strings", "Optimization"]
  },
  {
    id: "binary_search",
    title: "Binary Search Fundamentals",
    description: "Binary search is a divide-and-conquer algorithm that efficiently finds elements in sorted arrays. With each step, it eliminates half of the remaining elements, achieving logarithmic time complexity. This visualization demonstrates how binary search works on sorted arrays, rotated arrays, and other variants, showing the comparison steps and search space reduction at each iteration.",
    videoUrl: "/videos/two_pointers.mp4", // Using two_pointers video as placeholder until binary_search is generated
    thumbnailUrl: "/videos/binary_search_thumb.svg", // Using SVG thumbnail
    duration: 180,
    algorithmName: "Binary Search",
    topics: ["Arrays", "Searching", "Divide & Conquer"]
  },
  {
    id: "dynamic_programming",
    title: "Introduction to Dynamic Programming",
    description: "Dynamic programming is a method for solving complex problems by breaking them down into overlapping subproblems. This technique stores the results of subproblems to avoid redundant calculations, significantly improving efficiency. This visualization covers core DP concepts including memoization, tabulation, and state transitions through classic problems like Fibonacci, coin change, and path finding.",
    videoUrl: "/videos/two_pointers.mp4", // Using two_pointers video as placeholder until dynamic_programming is generated
    thumbnailUrl: "/videos/dp_thumb.svg", // Using SVG thumbnail
    duration: 240,
    algorithmName: "Dynamic Programming",
    topics: ["Optimization", "Memoization", "Recursion"]
  }
];

export default mockVideos;
