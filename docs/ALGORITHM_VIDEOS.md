## Algorithm Visualizations

The platform includes interactive algorithm visualizations to help users understand key algorithms like Two Pointers, Sliding Window, Binary Search, and Dynamic Programming.

### Generating New Algorithm Videos

To create new algorithm visualization videos:

1. Use the Manim Python library to create animations:
   ```bash
   cd backend/lessons/manim_worker/scenes
   python -m manim -ql two_pointers.py TwoPointers --custom_params=params.json
   ```

2. Copy the generated video to the public folder:
   ```bash
   cp backend/lessons/manim_worker/scenes/media/videos/two_pointers/480p15/TwoPointers.mp4 public/videos/algorithm_name.mp4
   ```

3. Generate a thumbnail for the video:
   ```bash
   npm run thumbnail public/videos/algorithm_name.mp4 public/videos/algorithm_name_thumb.jpg 5
   ```

4. Update the mockData.ts file to include the new video:
   ```typescript
   // In src/components/videos/mockData.ts
   {
     id: "algorithm_name",
     title: "Algorithm Name",
     description: "Description of the algorithm...",
     videoUrl: "/videos/algorithm_name.mp4",
     thumbnailUrl: "/videos/algorithm_name_thumb.jpg",
     duration: 180, // in seconds
     algorithmName: "Algorithm Name",
     topics: ["Topic1", "Topic2", "Topic3"]
   }
   ```

For SVG thumbnails, you can create custom SVG files in the public/videos directory and reference them in mockData.ts.
