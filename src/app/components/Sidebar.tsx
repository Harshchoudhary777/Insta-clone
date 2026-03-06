import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { currentUser, users } from "../data/mockData";
import { Link } from "react-router";

const suggestions = users.slice(0, 5).map((user, index) => ({
  ...user,
  followers: index === 0 ? "Followed by alex_travels + 3 more" : index === 1 ? "Followed by foodie_life + 5 more" : index === 2 ? "Followed by nature_lover + 2 more" : index === 3 ? "New to Instagram" : "Followed by coffee_daily",
}));

export function Sidebar() {
  return (
    <div className="hidden lg:block w-[320px] fixed right-0 top-[84px] px-4">
      {/* User Profile */}
      <Link to={`/profile/${currentUser.username}`} className="flex items-center justify-between mb-4 group">
        <div className="flex items-center gap-3">
          <Avatar className="w-14 h-14">
            <AvatarImage src={currentUser.avatar} />
            <AvatarFallback>ME</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold text-sm group-hover:text-gray-600">{currentUser.username}</div>
            <div className="text-sm text-gray-500">{currentUser.name}</div>
          </div>
        </div>
        <button className="text-xs text-blue-500 font-semibold hover:text-blue-700">
          Switch
        </button>
      </Link>

      {/* Suggestions Header */}
      <div className="flex items-center justify-between mb-3 mt-6">
        <span className="text-sm font-semibold text-gray-500">Suggestions For You</span>
        <button className="text-xs font-semibold hover:text-gray-500">See All</button>
      </div>

      {/* Suggestions List */}
      <div className="space-y-3">
        {suggestions.map((suggestion) => (
          <div key={suggestion.id} className="flex items-center justify-between">
            <Link to={`/profile/${suggestion.username}`} className="flex items-center gap-3 flex-1 min-w-0 group">
              <Avatar className="w-8 h-8">
                <AvatarImage src={suggestion.avatar} />
                <AvatarFallback>{suggestion.username.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate group-hover:text-gray-600">{suggestion.username}</div>
                <div className="text-xs text-gray-500 truncate">{suggestion.followers}</div>
              </div>
            </Link>
            <button className="text-xs text-blue-500 font-semibold hover:text-blue-700 ml-2">
              Follow
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-10 text-xs text-gray-400 space-y-2">
        <div className="flex flex-wrap gap-x-2 gap-y-1">
          <a href="#" className="hover:underline">About</a>
          <span>·</span>
          <a href="#" className="hover:underline">Help</a>
          <span>·</span>
          <a href="#" className="hover:underline">Press</a>
          <span>·</span>
          <a href="#" className="hover:underline">API</a>
          <span>·</span>
          <a href="#" className="hover:underline">Jobs</a>
          <span>·</span>
          <a href="#" className="hover:underline">Privacy</a>
          <span>·</span>
          <a href="#" className="hover:underline">Terms</a>
        </div>
        <div className="text-gray-400">© 2026 INSTAGRAM FROM META</div>
      </div>
    </div>
  );
}