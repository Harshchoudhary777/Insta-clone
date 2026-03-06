import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Volume2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { posts } from "../data/mockData";
import { useState } from "react";

export default function Reels() {
  const [liked, setLiked] = useState<{ [key: string]: boolean }>({});

  return (
    <div className="pt-[50px] md:pt-[60px] pb-[50px] md:pb-0 bg-black">
      <div className="max-w-[500px] mx-auto">
        {/* Reels Feed */}
        <div className="space-y-1">
          {posts.slice(0, 3).map((post) => (
            <div key={post.id} className="relative h-[calc(100vh-100px)] md:h-[calc(100vh-60px)] bg-black">
              {/* Reel Video/Image */}
              <img
                src={post.images[0]}
                alt="Reel"
                className="w-full h-full object-contain"
              />

              {/* Overlay Controls */}
              <div className="absolute inset-0 flex">
                {/* Left side - tap to like */}
                <div className="flex-1" />

                {/* Right side - actions */}
                <div className="flex flex-col items-center justify-end gap-4 p-4">
                  <button
                    onClick={() => setLiked({ ...liked, [post.id]: !liked[post.id] })}
                    className="flex flex-col items-center"
                  >
                    <Heart
                      className={`w-7 h-7 ${
                        liked[post.id] ? "fill-red-500 text-red-500" : "text-white"
                      }`}
                    />
                    <span className="text-xs text-white mt-1">
                      {liked[post.id] ? post.likes + 1 : post.likes}
                    </span>
                  </button>

                  <button className="flex flex-col items-center">
                    <MessageCircle className="w-7 h-7 text-white" />
                    <span className="text-xs text-white mt-1">{post.comments.length}</span>
                  </button>

                  <button className="flex flex-col items-center">
                    <Send className="w-7 h-7 text-white" />
                  </button>

                  <button className="flex flex-col items-center">
                    <Bookmark className="w-7 h-7 text-white" />
                  </button>

                  <button className="flex flex-col items-center">
                    <MoreHorizontal className="w-7 h-7 text-white" />
                  </button>

                  <button className="flex flex-col items-center mt-2">
                    <Volume2 className="w-6 h-6 text-white" />
                  </button>

                  <Avatar className="w-8 h-8 ring-2 ring-white mt-2">
                    <AvatarImage src={post.userAvatar} />
                    <AvatarFallback>{post.username.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </div>
              </div>

              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center gap-2 mb-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={post.userAvatar} />
                    <AvatarFallback>{post.username.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <span className="text-white font-semibold text-sm">{post.username}</span>
                  <button className="text-white text-sm font-semibold ml-2 px-3 py-1 border border-white rounded-lg hover:bg-white/10 transition-colors">
                    Follow
                  </button>
                </div>
                <p className="text-white text-sm">{post.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
