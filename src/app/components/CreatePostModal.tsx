import { useState } from "react";
import { X, Image as ImageIcon, MapPin, Smile } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { currentUser } from "../data/mockData";

interface CreatePostModalProps {
  onClose: () => void;
}

export function CreatePostModal({ onClose }: CreatePostModalProps) {
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [step, setStep] = useState<"select" | "edit">("select");
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
        setStep("edit");
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePost = () => {
    // In a real app, this would upload the post
    console.log("Posting:", { caption, location, image: previewImage });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-[800px] max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-3 border-b border-gray-200">
          <button onClick={onClose} className="hover:opacity-60">
            <X className="w-6 h-6" />
          </button>
          <h2 className="font-semibold">Create new post</h2>
          {step === "edit" ? (
            <button
              onClick={handlePost}
              className="text-blue-500 font-semibold text-sm hover:text-blue-700"
            >
              Share
            </button>
          ) : (
            <div className="w-6"></div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {step === "select" && !previewImage && (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] p-8">
              <ImageIcon className="w-24 h-24 text-gray-300 mb-4" />
              <h3 className="text-xl mb-2">Drag photos and videos here</h3>
              <label className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg cursor-pointer hover:bg-blue-600 transition-colors">
                Select from computer
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
              </label>
            </div>
          )}

          {step === "edit" && previewImage && (
            <div className="grid md:grid-cols-[1.5fr,1fr] h-full">
              {/* Image Preview */}
              <div className="bg-black flex items-center justify-center">
                <img
                  src={previewImage}
                  alt="Preview"
                  className="max-h-[600px] w-auto object-contain"
                />
              </div>

              {/* Caption and Details */}
              <div className="p-4 flex flex-col gap-4 border-l border-gray-200">
                <div className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={currentUser.avatar} />
                    <AvatarFallback>ME</AvatarFallback>
                  </Avatar>
                  <span className="font-semibold text-sm">{currentUser.username}</span>
                </div>

                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Write a caption..."
                  className="w-full h-32 resize-none outline-none text-sm"
                  maxLength={2200}
                />
                <div className="text-xs text-gray-400 text-right">
                  {caption.length}/2,200
                </div>

                <div className="flex items-center justify-between py-3 border-t border-gray-200">
                  <Smile className="w-5 h-5 text-gray-400" />
                </div>

                <div className="flex items-center gap-3 py-3 border-t border-gray-200">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Add location"
                    className="flex-1 outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col gap-2 mt-auto pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Hide like and view counts on this post</span>
                    <label className="relative inline-block w-11 h-6">
                      <input type="checkbox" className="peer sr-only" />
                      <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
