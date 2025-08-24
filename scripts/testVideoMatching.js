import React from 'react';
import { render, screen } from '@testing-library/react';
import AlgorithmVideoList from '../src/components/videos/AlgorithmVideoList';
import mockVideos from '../src/components/videos/mockData';
import { getRelevantVideos } from '../src/utils/videoMatcher.ts';

// Sample problems
const problems = [
  {
    id: '1',
    title: 'Two Sum',
    description: 'Find two numbers that add up to target',
    related_topics: 'array,hash table'
  },
  {
    id: '2',
    title: 'Longest Substring Without Repeating Characters',
    description: 'Find the longest substring without repeating characters',
    related_topics: 'string,sliding window,hash table'
  },
  {
    id: '3',
    title: 'Search in Rotated Sorted Array',
    description: 'Search for a target value in a rotated sorted array',
    related_topics: 'array,binary search'
  },
  {
    id: '4',
    title: 'Maximum Subarray',
    description: 'Find the contiguous subarray with the largest sum',
    related_topics: 'array,dynamic programming,divide and conquer'
  }
];

// This would be a unit test in a real app
function testVideoMatching() {
  console.log('Testing video matching for different problem types...\n');
  
  problems.forEach(problem => {
    const relevantVideos = getRelevantVideos(problem);
    console.log(`Problem: ${problem.title}`);
    console.log(`Topics: ${problem.related_topics}`);
    console.log('Matching algorithms:');
    
    if (relevantVideos.length === 0) {
      console.log('  None found');
    } else {
      relevantVideos.forEach(video => {
        console.log(`  - ${video.algorithmName}`);
      });
    }
    
    console.log('\n');
  });
}

// Execute the test
testVideoMatching();
