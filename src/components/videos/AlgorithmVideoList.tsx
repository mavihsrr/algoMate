import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { VideoContent } from '@/components/videos/VideoExplanation';
import VideoExplanation from '@/components/videos/VideoExplanation';
import { Play, Clock, ChevronRight, Info } from "lucide-react";

interface AlgorithmVideoListProps {
  videos: VideoContent[];
  title?: string;
  description?: string;
}

const AlgorithmVideoList = ({ 
  videos, 
  title = "Algorithm Visualizations", 
  description = "Visual explanations to help you understand key algorithms"
}: AlgorithmVideoListProps) => {
  const [selectedVideo, setSelectedVideo] = useState<VideoContent | null>(null);
  
  return (
    <div className="card-elevated p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </div>
      
      <div className="space-y-4">
        {videos.length > 0 ? (
          videos.map(video => (
            <Dialog key={video.id}>
              <DialogTrigger asChild>
                <div className="group flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted cursor-pointer transition-colors">
                  <div className="flex space-x-4">
                    <div className="relative overflow-hidden rounded-md w-24 h-16 flex-shrink-0">
                      <img 
                        src={video.thumbnailUrl} 
                        alt={video.title}
                        className="object-cover w-full h-full transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-70 group-hover:opacity-90 transition-opacity">
                        <div className="bg-primary/90 rounded-full p-1">
                          <Play className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-1">
                      <h4 className="font-medium">{video.title}</h4>
                      <div className="text-sm text-muted-foreground line-clamp-1">{video.algorithmName}</div>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, '0')}</span>
                      </div>
                    </div>
                  </div>
                  
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[900px] p-0">
                <VideoExplanation videoData={video} />
              </DialogContent>
            </Dialog>
          ))
        ) : (
          <div className="flex items-center justify-center p-8 bg-muted/30 rounded-lg">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Info className="text-muted-foreground h-8 w-8" />
              </div>
              <h4 className="font-medium text-lg">No matching visualizations</h4>
              <p className="text-muted-foreground">We don't have specific algorithm visualizations for this problem yet.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlgorithmVideoList;
