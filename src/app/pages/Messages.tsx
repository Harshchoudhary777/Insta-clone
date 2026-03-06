import { useState } from "react";
import { Edit, Info, Smile, Image as ImageIcon, Heart } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { messages, users } from "../data/mockData";

export default function Messages() {
  const [selectedChat, setSelectedChat] = useState(messages[0]);
  const [message, setMessage] = useState("");

  const chatMessages = [
    { id: "1", senderId: selectedChat.userId, text: "Hey! How are you?", timestamp: "10:30 AM" },
    { id: "2", senderId: "user1", text: "I'm good! Thanks for asking 😊", timestamp: "10:32 AM" },
    { id: "3", senderId: selectedChat.userId, text: selectedChat.lastMessage, timestamp: "10:35 AM" },
    { id: "4", senderId: "user1", text: "Will do! Looks amazing", timestamp: "10:36 AM" },
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log("Sending message:", message);
      setMessage("");
    }
  };

  return (
    <div className="pt-[50px] md:pt-[60px] pb-[50px] md:pb-0">
      <div className="max-w-[1200px] mx-auto h-[calc(100vh-50px)] md:h-[calc(100vh-60px)]">
        <div className="flex h-full border border-gray-200 bg-white">
          {/* Chat List */}
          <div className="w-full md:w-[350px] border-r border-gray-200 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold">your_username</h2>
              <button className="hover:opacity-60 transition-opacity">
                <Edit className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {messages.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat)}
                  className={`w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors ${
                    selectedChat.id === chat.id ? "bg-gray-100" : ""
                  }`}
                >
                  <Avatar className="w-14 h-14 flex-shrink-0">
                    <AvatarImage src={chat.avatar} />
                    <AvatarFallback>{chat.username.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-sm truncate">{chat.username}</span>
                      <span className="text-xs text-gray-500 flex-shrink-0 ml-2">{chat.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <p
                        className={`text-sm truncate ${
                          chat.unread ? "text-gray-900 font-semibold" : "text-gray-500"
                        }`}
                      >
                        {chat.lastMessage}
                      </p>
                      {chat.unread && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Window */}
          <div className="hidden md:flex flex-1 flex-col">
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={selectedChat.avatar} />
                  <AvatarFallback>{selectedChat.username.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <span className="font-semibold">{selectedChat.username}</span>
              </div>
              <button className="hover:opacity-60 transition-opacity">
                <Info className="w-6 h-6" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.senderId === "user1" ? "justify-end" : "justify-start"}`}
                >
                  {msg.senderId !== "user1" && (
                    <Avatar className="w-6 h-6 mr-2 flex-shrink-0">
                      <AvatarImage src={selectedChat.avatar} />
                      <AvatarFallback>{selectedChat.username.slice(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={`max-w-[70%] rounded-3xl px-4 py-2 ${
                      msg.senderId === "user1"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center gap-3 border border-gray-300 rounded-full px-4 py-2">
                <button className="hover:opacity-60 transition-opacity">
                  <Smile className="w-6 h-6 text-gray-400" />
                </button>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Message..."
                  className="flex-1 outline-none text-sm"
                />
                <button className="hover:opacity-60 transition-opacity">
                  <ImageIcon className="w-6 h-6 text-gray-400" />
                </button>
                <button className="hover:opacity-60 transition-opacity">
                  <Heart className="w-6 h-6 text-gray-400" />
                </button>
                {message.trim() && (
                  <button
                    onClick={handleSendMessage}
                    className="text-blue-500 font-semibold text-sm hover:text-blue-700"
                  >
                    Send
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
