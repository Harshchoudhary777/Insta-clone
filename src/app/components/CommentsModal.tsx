import { useState } from "react";
import { X, Heart, Smile, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { currentUser } from "../data/mockData";

interface Comment {
  id: string;
  username: string;
  text: string;
  likes: number;
}

interface CommentsModalProps {
  postId: string;
  username: string;
  userAvatar: string;
  postImage: string;
  caption: string;
  comments: Comment[];
  likes: number;
  onClose: () => void;
}

export function CommentsModal({
  username,
  userAvatar,
  postImage,
  caption,
  comments: initialComments,
  likes,
  onClose,
}: CommentsModalProps) {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(initialComments);
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set());

  const handlePostComment = () => {
    if (comment.trim()) {
      const newComment = {
        id: `c${Date.now()}`,
        username: currentUser.username,
        text: comment,
        likes: 0,
      };
      setComments([...comments, newComment]);
      setComment("");
    }
  };

  const toggleLikeComment = (commentId: string) => {
    const newLiked = new Set(likedComments);
    if (newLiked.has(commentId)) {
      newLiked.delete(commentId);
    } else {
      newLiked.add(commentId);
    }
    setLikedComments(newLiked);
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-0 md:p-4">
      <div className="bg-white w-full h-full md:h-auto md:max-h-[90vh] md:rounded-lg overflow-hidden flex flex-col md:flex-row md:max-w-[1200px]">
        {/* Image Section - Hidden on mobile */}
        <div className="hidden md:flex md:w-[60%] bg-black items-center justify-center">
          <img
            src={postImage}
            alt="Post"
            className="max-h-[90vh] w-auto object-contain"
          />
        </div>

        {/* Comments Section */}
        <div className="flex flex-col flex-1 md:w-[40%] h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-3 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src={userAvatar} />
                <AvatarFallback>{username.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-semibold">{username}</span>
            </div>
            <button onClick={onClose} className="hover:opacity-60">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Comments List */}
          <div className="flex-1 overflow-y-auto p-4">
            {/* Original Caption */}
            <div className="flex gap-3 mb-4">
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarImage src={userAvatar} />
                <AvatarFallback>{username.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-semibold mr-2">{username}</span>
                  {caption}
                </p>
                <p className="text-xs text-gray-500 mt-1">1w</p>
              </div>
            </div>

            {/* Comments */}
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-3 mb-4">
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarImage src={comment.username === currentUser.username ? currentUser.avatar : userAvatar} />
                  <AvatarFallback>{comment.username.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-semibold mr-2">{comment.username}</span>
                    {comment.text}
                  </p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                    <span>2h</span>
                    <button className="font-semibold hover:text-gray-700">
                      {likedComments.has(comment.id) ? comment.likes + 1 : comment.likes} likes
                    </button>
                    <button className="font-semibold hover:text-gray-700">Reply</button>
                    <button className="hover:text-gray-700">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => toggleLikeComment(comment.id)}
                  className="flex-shrink-0 mt-1"
                >
                  <Heart
                    className={`w-3 h-3 ${
                      likedComments.has(comment.id) ? "fill-red-500 text-red-500" : "text-gray-400"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Actions Footer */}
          <div className="border-t border-gray-200">
            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-4">
                <button className="hover:opacity-60 transition-opacity">
                  <Heart className="w-6 h-6" />
                </button>
                <button className="hover:opacity-60 transition-opacity">
                  <Smile className="w-6 h-6" />
                </button>
              </div>
            </div>
            
            <div className="px-3 pb-2">
              <span className="text-sm font-semibold">{likes} likes</span>
              <p className="text-xs text-gray-500 mt-1">MARCH 6</p>
            </div>

            {/* Add Comment Input */}
            <div className="flex items-center gap-3 p-3 border-t border-gray-200">
              <Smile className="w-6 h-6 text-gray-400 cursor-pointer hover:opacity-60" />
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handlePostComment()}
                placeholder="Add a comment..."
                className="flex-1 outline-none text-sm"
              />
              {comment.trim() && (
                <button
                  onClick={handlePostComment}
                  className="text-sm text-blue-500 font-semibold hover:text-blue-700"
                >
                  Post
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
