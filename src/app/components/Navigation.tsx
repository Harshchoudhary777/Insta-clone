import { Heart, Home, MessageCircle, PlusSquare, Search, Compass, Clapperboard, Menu } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Link, useLocation } from "react-router";
import { currentUser } from "../data/mockData";
import { useState } from "react";
import { NotificationsPopover } from "./NotificationsPopover";
import { CreatePostModal } from "./CreatePostModal";

export function Navigation() {
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/explore", icon: Compass, label: "Explore" },
    { path: "/reels", icon: Clapperboard, label: "Reels" },
    { path: "/messages", icon: MessageCircle, label: "Messages" },
  ];

  return (
    <>
      {/* Desktop/Tablet Navigation */}
      <header className="hidden md:block fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
        <div className="max-w-[1200px] mx-auto px-4 h-[60px] flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <h1 className="text-2xl font-semibold tracking-tight">Instagram</h1>
          </Link>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center flex-1 max-w-[268px] mx-auto">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-10 pr-4 py-1.5 bg-gray-100 rounded-lg text-sm outline-none focus:bg-gray-50"
              />
            </div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-4">
            <Link to="/" className={`hover:opacity-60 transition-opacity ${isActive("/") ? "opacity-100" : "opacity-70"}`}>
              <Home className={`w-6 h-6 ${isActive("/") ? "fill-black" : ""}`} />
            </Link>
            <Link to="/explore" className={`hover:opacity-60 transition-opacity ${isActive("/explore") ? "opacity-100" : "opacity-70"}`}>
              <Compass className={`w-6 h-6 ${isActive("/explore") ? "fill-black" : ""}`} />
            </Link>
            <Link to="/reels" className={`hover:opacity-60 transition-opacity ${isActive("/reels") ? "opacity-100" : "opacity-70"}`}>
              <Clapperboard className={`w-6 h-6 ${isActive("/reels") ? "fill-black" : ""}`} />
            </Link>
            <Link to="/messages" className={`hover:opacity-60 transition-opacity ${isActive("/messages") ? "opacity-100" : "opacity-70"}`}>
              <MessageCircle className={`w-6 h-6 ${isActive("/messages") ? "fill-black" : ""}`} />
            </Link>
            <button 
              onClick={() => setShowCreatePost(true)}
              className="hover:opacity-60 transition-opacity"
            >
              <PlusSquare className="w-6 h-6" />
            </button>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="hover:opacity-60 transition-opacity relative"
            >
              <Heart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <Link to={`/profile/${currentUser.username}`} className="hover:opacity-60 transition-opacity">
              <Avatar className="w-7 h-7 ring-2 ring-transparent hover:ring-gray-300 transition-all">
                <AvatarImage src={currentUser.avatar} />
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="flex items-center justify-around h-[50px] px-2">
          {navLinks.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center justify-center w-12 h-12 hover:opacity-60 transition-opacity ${
                isActive(path) ? "opacity-100" : "opacity-70"
              }`}
              aria-label={label}
            >
              <Icon className={`w-6 h-6 ${isActive(path) ? "fill-black" : ""}`} />
            </Link>
          ))}
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="flex items-center justify-center w-12 h-12 hover:opacity-60 transition-opacity relative"
            aria-label="Notifications"
          >
            <Heart className="w-6 h-6" />
            <span className="absolute top-2 right-3 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <Link
            to={`/profile/${currentUser.username}`}
            className="flex items-center justify-center w-12 h-12 hover:opacity-60 transition-opacity"
            aria-label="Profile"
          >
            <Avatar className="w-6 h-6">
              <AvatarImage src={currentUser.avatar} />
              <AvatarFallback>ME</AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </nav>

      {/* Mobile Top Bar */}
      <header className="md:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
        <div className="px-4 h-[50px] flex items-center justify-between">
          <Link to="/">
            <h1 className="text-xl font-semibold tracking-tight">Instagram</h1>
          </Link>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowCreatePost(true)}
              className="hover:opacity-60 transition-opacity"
            >
              <PlusSquare className="w-6 h-6" />
            </button>
            <button className="hover:opacity-60 transition-opacity">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Notifications Popover */}
      {showNotifications && (
        <NotificationsPopover onClose={() => setShowNotifications(false)} />
      )}

      {/* Create Post Modal */}
      {showCreatePost && (
        <CreatePostModal onClose={() => setShowCreatePost(false)} />
      )}
    </>
  );
}
