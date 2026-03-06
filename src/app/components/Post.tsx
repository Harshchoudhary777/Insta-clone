import { Bookmark, Heart, MessageCircle, MoreHorizontal, Send, Smile, ChevronLeft, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useState } from "react";
import { CommentsModal } from "./CommentsModal";

interface PostProps {
  id: string;
  username: string;
  userAvatar: string;
  images: string[];
  likes: number;
  caption: string;
  location?: string;
  timeAgo: string;
  comments: Array<{ id: string; username: string; text: string; likes: number }>;
}

export function Post({ id, username, userAvatar, images, likes, caption, location, timeAgo, comments }: PostProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showLikeAnimation, setShowLikeAnimation] = useState(false);

  const handleDoubleTap = () => {
    if (!isLiked) {
      setIsLiked(true);
      setShowLikeAnimation(true);
      setTimeout(() => setShowLikeAnimation(false), 1000);
    }
  };

  const nextImage = () => {
    if (currentImageIndex < images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-lg mb-4 md:mb-6">
        {/* Post Header */}
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarImage src={userAvatar} />
              <AvatarFallback>{username.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <span className="text-sm font-semibold">{username}</span>
              {location && (
                <div className="text-xs text-gray-500">{location}</div>
              )}
            </div>
          </div>
          <button className="hover:opacity-60 transition-opacity">
            <MoreHorizontal className="w-6 h-6" />
          </button>
        </div>

        {/* Post Image/Carousel */}
        <div className="relative w-full aspect-square bg-gray-100">
          <img 
            src={images[currentImageIndex]} 
            alt="Post" 
            className="w-full h-full object-cover cursor-pointer select-none"
            onDoubleClick={handleDoubleTap}
          />
          
          {/* Like Animation */}
          {showLikeAnimation && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Heart className="w-24 h-24 text-white fill-white animate-[ping_1s_ease-in-out]" />
            </div>
          )}

          {/* Carousel Controls */}
          {images.length > 1 && (
            <>
              {currentImageIndex > 0 && (
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              {currentImageIndex < images.length - 1 && (
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
              
              {/* Carousel Indicators */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                {images.map((_, index) => (
                  <div
                    key={index}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      index === currentImageIndex ? "bg-blue-500 w-2 h-2" : "bg-gray-400/60"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Actions */}
        <div className="p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-4">
              <button
                className="hover:opacity-60 transition-opacity"
                onClick={() => setIsLiked(!isLiked)}
              >
                <Heart className={`w-6 h-6 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
              </button>
              <button 
                className="hover:opacity-60 transition-opacity"
                onClick={() => setShowComments(true)}
              >
                <MessageCircle className="w-6 h-6" />
              </button>
              <button className="hover:opacity-60 transition-opacity">
                <Send className="w-6 h-6" />
              </button>
            </div>
            <button
              className="hover:opacity-60 transition-opacity"
              onClick={() => setIsSaved(!isSaved)}
            >
              <Bookmark className={`w-6 h-6 ${isSaved ? "fill-black" : ""}`} />
            </button>
          </div>

          {/* Likes Count */}
          <div className="mb-2">
            <span className="text-sm font-semibold">{isLiked ? likes + 1 : likes} likes</span>
          </div>

          {/* Caption */}
          <div className="mb-1">
            <span className="text-sm">
              <span className="font-semibold mr-2">{username}</span>
              {caption}
            </span>
          </div>

          {/* View Comments */}
          {comments.length > 0 && (
            <button 
              onClick={() => setShowComments(true)}
              className="text-sm text-gray-500 mb-1 hover:text-gray-700"
            >
              View all {comments.length} comments
            </button>
          )}

          {/* Time */}
          <div className="text-xs text-gray-500 mb-3">{timeAgo}</div>

          {/* Add Comment */}
          <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
            <Smile className="w-6 h-6 text-gray-400 cursor-pointer hover:opacity-60" />
            <input
              type="text"
              placeholder="Add a comment..."
              className="flex-1 outline-none text-sm"
              onClick={() => setShowComments(true)}
            />
            <button className="text-sm text-blue-500 font-semibold hover:text-blue-700">Post</button>
          </div>
        </div>
      </div>

      {/* Comments Modal */}
      {showComments && (
        <CommentsModal
          postId={id}
          username={username}
          userAvatar={userAvatar}
          postImage={images[0]}
          caption={caption}
          comments={comments}
          likes={isLiked ? likes + 1 : likes}
          onClose={() => setShowComments(false)}
        />
      )}
    </>
  );
}