import { useState, useEffect } from "react";
import { X, Pause, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface Story {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  images: string[];
  seen?: boolean;
}

interface StoryViewerProps {
  stories: Story[];
  initialStoryIndex: number;
  onClose: () => void;
}

export function StoryViewer({ stories, initialStoryIndex, onClose }: StoryViewerProps) {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(initialStoryIndex);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentStory = stories[currentStoryIndex];
  const currentImage = currentStory.images[currentImageIndex];

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Move to next image or story
          if (currentImageIndex < currentStory.images.length - 1) {
            setCurrentImageIndex(currentImageIndex + 1);
            return 0;
          } else if (currentStoryIndex < stories.length - 1) {
            setCurrentStoryIndex(currentStoryIndex + 1);
            setCurrentImageIndex(0);
            return 0;
          } else {
            onClose();
            return 0;
          }
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isPaused, currentStoryIndex, currentImageIndex, currentStory.images.length, stories.length, onClose]);

  const goToNextStory = () => {
    if (currentImageIndex < currentStory.images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
      setProgress(0);
    } else if (currentStoryIndex < stories.length - 1) {
      setCurrentStoryIndex(currentStoryIndex + 1);
      setCurrentImageIndex(0);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const goToPreviousStory = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
      setProgress(0);
    } else if (currentStoryIndex > 0) {
      setCurrentStoryIndex(currentStoryIndex - 1);
      const prevStory = stories[currentStoryIndex - 1];
      setCurrentImageIndex(prevStory.images.length - 1);
      setProgress(0);
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      {/* Background Click Areas */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1/3 cursor-pointer"
        onClick={goToPreviousStory}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-1/3 cursor-pointer"
        onClick={goToNextStory}
      />

      {/* Story Container */}
      <div className="relative w-full max-w-[500px] h-full max-h-[100vh] md:max-h-[90vh] bg-black">
        {/* Progress Bars */}
        <div className="absolute top-0 left-0 right-0 flex gap-1 p-2 z-10">
          {currentStory.images.map((_, index) => (
            <div key={index} className="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-100"
                style={{
                  width: `${
                    index < currentImageIndex
                      ? 100
                      : index === currentImageIndex
                      ? progress
                      : 0
                  }%`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-4 pt-6 flex items-center justify-between z-10 bg-gradient-to-b from-black/60 to-transparent">
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8 ring-2 ring-white">
              <AvatarImage src={currentStory.avatar} />
              <AvatarFallback>{currentStory.username.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <span className="text-white text-sm font-semibold">{currentStory.username}</span>
            <span className="text-white/70 text-xs">5h</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="text-white hover:opacity-70 transition-opacity"
            >
              {isPaused ? <Play className="w-6 h-6" /> : <Pause className="w-6 h-6" />}
            </button>
            <button onClick={onClose} className="text-white hover:opacity-70 transition-opacity">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Story Image */}
        <img
          src={currentImage}
          alt="Story"
          className="w-full h-full object-contain"
        />

        {/* Navigation Arrows */}
        {currentStoryIndex > 0 && (
          <button
            onClick={goToPreviousStory}
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
        )}
        {currentStoryIndex < stories.length - 1 && (
          <button
            onClick={goToNextStory}
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        )}
      </div>
    </div>
  );
}
