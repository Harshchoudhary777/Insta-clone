import { exploreImages } from "../data/mockData";
import { Heart, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Explore() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="pt-[50px] md:pt-[60px] pb-[50px] md:pb-4">
      <div className="max-w-[1200px] mx-auto px-1">
        {/* Grid */}
        <div className="grid grid-cols-3 gap-1">
          {exploreImages.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square bg-gray-100 cursor-pointer overflow-hidden group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={image}
                alt={`Explore ${index + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* Hover Overlay */}
              <div
                className={`absolute inset-0 bg-black/30 flex items-center justify-center gap-6 transition-opacity ${
                  hoveredIndex === index ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="flex items-center gap-2 text-white">
                  <Heart className="w-6 h-6 fill-white" />
                  <span className="font-semibold">{Math.floor(Math.random() * 5000)}</span>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <MessageCircle className="w-6 h-6 fill-white" />
                  <span className="font-semibold">{Math.floor(Math.random() * 100)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
