import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { stories as storiesData } from "../data/mockData";
import { useState } from "react";
import { StoryViewer } from "./StoryViewer";

export function Stories() {
  const [showStoryViewer, setShowStoryViewer] = useState(false);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0);

  const handleStoryClick = (index: number) => {
    setSelectedStoryIndex(index);
    setShowStoryViewer(true);
  };

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4 md:mb-6">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          {storiesData.map((story, index) => (
            <button
              key={story.id}
              onClick={() => handleStoryClick(index)}
              className="flex flex-col items-center gap-1 flex-shrink-0"
            >
              <div
                className={`p-0.5 rounded-full ${
                  story.isYours
                    ? "bg-gray-300"
                    : story.seen
                    ? "bg-gray-300"
                    : "bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500"
                }`}
              >
                <div className="bg-white p-0.5 rounded-full">
                  <Avatar className="w-14 h-14">
                    <AvatarImage src={story.avatar} />
                    <AvatarFallback>{story.username.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </div>
              </div>
              <span className="text-xs text-gray-900 max-w-[64px] truncate">
                {story.isYours ? "Your story" : story.username}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Story Viewer Modal */}
      {showStoryViewer && (
        <StoryViewer
          stories={storiesData}
          initialStoryIndex={selectedStoryIndex}
          onClose={() => setShowStoryViewer(false)}
        />
      )}
    </>
  );
}