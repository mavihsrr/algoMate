#!/usr/bin/env python3
"""
Manim Video Generation Worker

This script manages the generation of algorithm visualization videos using Manim.
It provides an API interface for the frontend to request video generation.
"""

import os
import sys
import json
import time
import logging
import subprocess
from pathlib import Path
from flask import Flask, request, jsonify, send_file

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[logging.StreamHandler()]
)
logger = logging.getLogger(__name__)

app = Flask(__name__)

# Define paths
BASE_DIR = Path(__file__).resolve().parent
SCENES_DIR = BASE_DIR / "scenes"
OUTPUT_DIR = BASE_DIR / "outputs"
THUMBNAIL_DIR = BASE_DIR / "thumbnails"

# Create directories if they don't exist
OUTPUT_DIR.mkdir(exist_ok=True)
THUMBNAIL_DIR.mkdir(exist_ok=True)

# Define available algorithm scenes
ALGORITHM_SCENES = {
    "two_pointers": {
        "file": "two_pointers.py",
        "class": "TwoPointersScene",
        "title": "Two Pointers Technique",
        "description": "Learn how to efficiently solve problems using the two pointers approach. This technique is commonly used for searching pairs in a sorted array.",
        "duration": 120,  # in seconds
        "algorithm_name": "Two Pointers",
        "topics": ["Arrays", "Searching", "Sorting"]
    },
    "sliding_window": {
        "file": "two_pointers.py",
        "class": "SlidingWindowScene",
        "title": "Sliding Window Technique",
        "description": "Master the sliding window technique for solving array and string problems with optimal time complexity.",
        "duration": 150,  # in seconds
        "algorithm_name": "Sliding Window",
        "topics": ["Arrays", "Strings", "Optimization"]
    }
}

@app.route('/api/videos', methods=['GET'])
def list_videos():
    """Return a list of available algorithm videos"""
    videos = []
    
    for video_id, data in ALGORITHM_SCENES.items():
        video_path = OUTPUT_DIR / f"{video_id}.mp4"
        thumbnail_path = THUMBNAIL_DIR / f"{video_id}.jpg"
        
        # Check if video has been generated
        is_generated = video_path.exists()
        
        videos.append({
            "id": video_id,
            "title": data["title"],
            "description": data["description"],
            "videoUrl": f"/api/videos/{video_id}/stream" if is_generated else None,
            "thumbnailUrl": f"/api/videos/{video_id}/thumbnail" if thumbnail_path.exists() else "/placeholder.svg",
            "duration": data["duration"],
            "algorithmName": data["algorithm_name"],
            "topics": data["topics"],
            "isGenerated": is_generated
        })
    
    return jsonify({"videos": videos})

@app.route('/api/videos/<video_id>/generate', methods=['POST'])
def generate_video(video_id):
    """Generate a video for the specified algorithm"""
    if video_id not in ALGORITHM_SCENES:
        return jsonify({"error": "Algorithm not found"}), 404
    
    algorithm = ALGORITHM_SCENES[video_id]
    
    # Check if custom parameters were provided
    params = request.json.get('params', {})
    
    # Create a parameters file if needed
    param_file = None
    if params:
        param_file = OUTPUT_DIR / f"{video_id}_params.json"
        with open(param_file, 'w') as f:
            json.dump(params, f)
    
    # Build the manim command
    scene_file = SCENES_DIR / algorithm["file"]
    scene_class = algorithm["class"]
    
    cmd = [
        "manim",
        "-ql",  # Quality: low for faster generation
        "--media_dir", str(OUTPUT_DIR),
        str(scene_file),
        scene_class
    ]
    
    if param_file:
        cmd.append(f"--custom_params={param_file}")
    
    # Run the manim command
    try:
        logger.info(f"Generating video for {video_id} with command: {' '.join(cmd)}")
        result = subprocess.run(cmd, capture_output=True, text=True)
        
        if result.returncode != 0:
            logger.error(f"Error generating video: {result.stderr}")
            return jsonify({
                "success": False,
                "error": result.stderr
            }), 500
        
        # Generate a thumbnail from the video
        video_path = OUTPUT_DIR / f"{scene_class}.mp4"
        thumbnail_path = THUMBNAIL_DIR / f"{video_id}.jpg"
        
        if video_path.exists():
            # Use ffmpeg to extract a frame as thumbnail
            thumbnail_cmd = [
                "ffmpeg",
                "-i", str(video_path),
                "-ss", "00:00:03",  # 3 seconds into the video
                "-frames:v", "1",
                str(thumbnail_path)
            ]
            
            subprocess.run(thumbnail_cmd, capture_output=True)
            
            # Rename the output file to match video_id
            target_path = OUTPUT_DIR / f"{video_id}.mp4"
            video_path.rename(target_path)
            
            return jsonify({
                "success": True,
                "videoUrl": f"/api/videos/{video_id}/stream",
                "thumbnailUrl": f"/api/videos/{video_id}/thumbnail"
            })
        else:
            return jsonify({
                "success": False,
                "error": "Video file not created"
            }), 500
            
    except Exception as e:
        logger.exception("Error generating video")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@app.route('/api/videos/<video_id>/stream')
def stream_video(video_id):
    """Stream a generated video"""
    video_path = OUTPUT_DIR / f"{video_id}.mp4"
    
    if not video_path.exists():
        return jsonify({"error": "Video not found"}), 404
    
    return send_file(video_path, mimetype='video/mp4')

@app.route('/api/videos/<video_id>/thumbnail')
def get_thumbnail(video_id):
    """Get the thumbnail for a video"""
    thumbnail_path = THUMBNAIL_DIR / f"{video_id}.jpg"
    
    if not thumbnail_path.exists():
        return jsonify({"error": "Thumbnail not found"}), 404
    
    return send_file(thumbnail_path, mimetype='image/jpeg')

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8001))
    app.run(debug=True, host='0.0.0.0', port=port)
