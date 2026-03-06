import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { notifications } from "../data/mockData";
import { X } from "lucide-react";

interface NotificationsPopoverProps {
  onClose: () => void;
}

export function NotificationsPopover({ onClose }: NotificationsPopoverProps) {
  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40" 
        onClick={onClose}
      />
      
      {/* Popover */}
      <div className="fixed right-4 top-[70px] md:right-auto md:left-1/2 md:-translate-x-1/2 w-[calc(100vw-2rem)] md:w-[400px] max-h-[500px] bg-white rounded-lg shadow-2xl border border-gray-200 z-50 overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="font-semibold">Notifications</h3>
          <button onClick={onClose} className="md:hidden hover:opacity-60">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="overflow-y-auto max-h-[450px]">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className="flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors"
            >
              <Avatar className="w-11 h-11 flex-shrink-0">
                <AvatarImage src={notification.avatar} />
                <AvatarFallback>{notification.username.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="font-semibold">{notification.username}</span>{" "}
                  <span className="text-gray-700">{notification.action}</span>
                  <span className="text-gray-400 ml-2">{notification.timestamp}</span>
                </p>
              </div>
              
              {notification.postImage && (
                <img
                  src={notification.postImage}
                  alt="Post thumbnail"
                  className="w-11 h-11 object-cover flex-shrink-0"
                />
              )}
              
              {notification.type === "follow" && (
                <button className="px-4 py-1 bg-blue-500 text-white text-sm font-semibold rounded-lg hover:bg-blue-600 flex-shrink-0">
                  Follow
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
