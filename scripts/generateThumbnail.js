import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';

/**
 * Utility to generate a thumbnail from a video file
 * This script requires ffmpeg to be installed
 * 
 * Usage:
 *   node generateThumbnail.js <videoPath> <outputPath> <timeInSeconds>
 * 
 * Example:
 *   node generateThumbnail.js ./public/videos/two_pointers.mp4 ./public/videos/two_pointers_thumb.jpg 5
 */

const videoPath = process.argv[2];
const outputPath = process.argv[3];
const timeInSeconds = process.argv[4] || '3'; // Default to 3 seconds into the video

if (!videoPath || !outputPath) {
  console.error('Usage: node generateThumbnail.js <videoPath> <outputPath> <timeInSeconds>');
  process.exit(1);
}

// Make sure the video exists
if (!fs.existsSync(videoPath)) {
  console.error(`Video file doesn't exist: ${videoPath}`);
  process.exit(1);
}

// Make sure the output directory exists
const outputDir = path.dirname(outputPath);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Generate thumbnail using ffmpeg
const ffmpegCommand = `ffmpeg -i "${videoPath}" -ss ${timeInSeconds} -vframes 1 "${outputPath}" -y`;

console.log(`Generating thumbnail at ${timeInSeconds}s from ${videoPath}...`);

exec(ffmpegCommand, (error, stdout, stderr) => {
  if (error) {
    console.error(`Error generating thumbnail: ${error.message}`);
    return;
  }
  
  console.log(`Thumbnail successfully generated at: ${outputPath}`);
});
