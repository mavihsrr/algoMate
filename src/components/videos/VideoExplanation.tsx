import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export interface VideoContent {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: number; // in seconds
  algorithmName: string;
  topics: string[];
}

interface VideoExplanationProps {
  videoData: VideoContent;
  onClose?: () => void;
}

const VideoExplanation = ({ videoData, onClose }: VideoExplanationProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [videoRef, setVideoRef] = useState<HTMLVideoElement | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (isPlaying && videoRef) {
      timer = setInterval(() => {
        setCurrentTime(videoRef.currentTime);
      }, 1000);
    }
    
    return () => {
      clearInterval(timer);
    };
  }, [isPlaying, videoRef]);
  
  const handleVideoRef = (ref: HTMLVideoElement | null) => {
    if (ref) {
      setVideoRef(ref);
      ref.addEventListener('loadeddata', () => {
        setIsLoading(false);
      });
      ref.addEventListener('ended', () => {
        setIsPlaying(false);
        setCurrentTime(0);
        if (videoRef) videoRef.currentTime = 0;
      });
    }
  };
  
  const togglePlay = () => {
    if (videoRef) {
      if (isPlaying) {
        videoRef.pause();
      } else {
        videoRef.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  const restartVideo = () => {
    if (videoRef) {
      videoRef.currentTime = 0;
      setCurrentTime(0);
      if (!isPlaying) {
        videoRef.play();
        setIsPlaying(true);
      }
    }
  };
  
  const toggleMute = () => {
    if (videoRef) {
      videoRef.muted = !videoRef.muted;
      setIsMuted(!isMuted);
    }
  };
  
  const handleTimeUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
    if (videoRef) {
      videoRef.currentTime = newTime;
    }
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' + secs : secs}`;
  };
  
  return (
    <div className="bg-background rounded-lg overflow-hidden shadow-xl">
      {/* Video Header */}
      <div className="p-4 bg-muted flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg">{videoData.title}</h3>
          <p className="text-sm text-muted-foreground">{videoData.algorithmName}</p>
        </div>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose}>
            <span className="sr-only">Close</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </Button>
        )}
      </div>
      
      {/* Video Container */}
      <div className="relative bg-black aspect-video">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        )}
        <video
          ref={handleVideoRef}
          src={videoData.videoUrl}
          poster={videoData.thumbnailUrl}
          className="w-full h-full"
          onClick={togglePlay}
        />
        
        {/* Overlay for play/pause on click */}
        <div 
          className="absolute inset-0 bg-black bg-opacity-0 flex items-center justify-center cursor-pointer"
          onClick={togglePlay}
        >
          {!isPlaying && !isLoading && (
            <div className="bg-black bg-opacity-50 rounded-full p-4 transition-opacity opacity-80 hover:opacity-100">
              <Play className="w-8 h-8 text-white" />
            </div>
          )}
        </div>
      </div>
      
      {/* Video Controls */}
      <div className="p-4 bg-muted/50">
        <div className="flex items-center space-x-1 mb-2">
          <span className="text-xs text-muted-foreground">{formatTime(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={videoData.duration}
            value={currentTime}
            onChange={handleTimeUpdate}
            className="flex-1 h-1.5 mx-2 rounded-full bg-muted appearance-none cursor-pointer accent-primary"
          />
          <span className="text-xs text-muted-foreground">{formatTime(videoData.duration)}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={togglePlay}>
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{isPlaying ? 'Pause' : 'Play'}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={restartVideo}>
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Restart</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={toggleMute}>
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{isMuted ? 'Unmute' : 'Mute'}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          
          <div className="flex items-center">
            <div className="flex gap-1">
              {videoData.topics.map((topic, index) => (
                <span key={index} className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Video Description */}
      <div className="p-4">
        <h4 className="font-medium mb-2">Description</h4>
        <p className="text-sm text-muted-foreground mb-4">{videoData.description}</p>
      </div>
    </div>
  );
};

export default VideoExplanation;
