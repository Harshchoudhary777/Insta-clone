import { Settings, Grid, Bookmark, UserSquare2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { currentUser, posts } from "../data/mockData";
import { useState } from "react";

export default function Profile() {
  const [activeTab, setActiveTab] = useState<"posts" | "saved" | "tagged">("posts");

  return (
    <div className="pt-[50px] md:pt-[60px] pb-[50px] md:pb-4">
      <div className="max-w-[935px] mx-auto px-4">
        {/* Profile Header */}
        <div className="py-8 md:py-12">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Avatar */}
            <div className="flex justify-center md:justify-start">
              <Avatar className="w-20 h-20 md:w-[150px] md:h-[150px]">
                <AvatarImage src={currentUser.avatar} />
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              {/* Username and Actions */}
              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
                <h2 className="text-xl">{currentUser.username}</h2>
                <div className="flex gap-2">
                  <button className="px-4 py-1.5 bg-gray-100 rounded-lg font-semibold text-sm hover:bg-gray-200 transition-colors">
                    Edit profile
                  </button>
                  <button className="px-4 py-1.5 bg-gray-100 rounded-lg font-semibold text-sm hover:bg-gray-200 transition-colors">
                    View archive
                  </button>
                  <button className="p-1.5 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Settings className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mb-6">
                <div>
                  <span className="font-semibold">{currentUser.posts}</span>
                  <span className="text-gray-600 ml-1">posts</span>
                </div>
                <button className="hover:opacity-60">
                  <span className="font-semibold">{currentUser.followers}</span>
                  <span className="text-gray-600 ml-1">followers</span>
                </button>
                <button className="hover:opacity-60">
                  <span className="font-semibold">{currentUser.following}</span>
                  <span className="text-gray-600 ml-1">following</span>
                </button>
              </div>

              {/* Bio */}
              <div>
                <p className="font-semibold">{currentUser.name}</p>
                <p className="whitespace-pre-line">{currentUser.bio}</p>
                <a href={`https://${currentUser.website}`} className="text-blue-900 font-semibold">
                  {currentUser.website}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-gray-200">
          <div className="flex justify-center gap-12">
            <button
              onClick={() => setActiveTab("posts")}
              className={`flex items-center gap-2 py-3 text-xs font-semibold tracking-wider transition-colors border-t ${
                activeTab === "posts"
                  ? "text-gray-900 border-gray-900"
                  : "text-gray-400 border-transparent"
              }`}
            >
              <Grid className="w-3 h-3" />
              POSTS
            </button>
            <button
              onClick={() => setActiveTab("saved")}
              className={`flex items-center gap-2 py-3 text-xs font-semibold tracking-wider transition-colors border-t ${
                activeTab === "saved"
                  ? "text-gray-900 border-gray-900"
                  : "text-gray-400 border-transparent"
              }`}
            >
              <Bookmark className="w-3 h-3" />
              SAVED
            </button>
            <button
              onClick={() => setActiveTab("tagged")}
              className={`flex items-center gap-2 py-3 text-xs font-semibold tracking-wider transition-colors border-t ${
                activeTab === "tagged"
                  ? "text-gray-900 border-gray-900"
                  : "text-gray-400 border-transparent"
              }`}
            >
              <UserSquare2 className="w-3 h-3" />
              TAGGED
            </button>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="py-8">
          {activeTab === "posts" && (
            <div className="grid grid-cols-3 gap-1 md:gap-7">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="relative aspect-square bg-gray-100 cursor-pointer group overflow-hidden"
                >
                  <img
                    src={post.images[0]}
                    alt="Post"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                    <div className="flex items-center gap-2 text-white">
                      <span className="font-semibold">{post.likes}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "saved" && (
            <div className="flex flex-col items-center justify-center py-12">
              <Bookmark className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Save</h3>
              <p className="text-gray-500 text-sm">Save photos and videos that you want to see again.</p>
            </div>
          )}

          {activeTab === "tagged" && (
            <div className="flex flex-col items-center justify-center py-12">
              <UserSquare2 className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Photos of you</h3>
              <p className="text-gray-500 text-sm">When people tag you in photos, they'll appear here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
