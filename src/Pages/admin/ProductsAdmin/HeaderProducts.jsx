import React from "react";
import { Plus } from "lucide-react";

const HeaderProducts = ({ onAddClick }) => {
  return (
    <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 p-6 md:p-8 rounded-2xl animate-slideUp border-b border-gray-800/50 mb-4">
      {/* Left Section */}
      <div className="flex flex-col gap-2">
        <h1
          className="text-3xl md:text-5xl text-[var(--titleColor)] font-bold tracking-tight"
          style={{ fontFamily: "Ralgine, sans-serif" }}
        >
          Dish Management
        </h1>
        <p className="text-gray-400 text-sm md:text-base max-w-md leading-relaxed">
          Add, modify, or remove dishes from your menu and keep everything
          organized.
        </p>
      </div>

      {/* Right Section - Action Button */}
      <div className="flex items-center">
        <button
          onClick={onAddClick}
          className="
            w-full md:w-auto 
            flex items-center justify-center gap-2 
            bg-[var(--titleColor)] text-black 
            px-6 py-3 md:py-2.5 rounded-xl 
            font-bold text-base md:text-lg 
            hover:scale-105 active:scale-95
            hover:shadow-xl hover:shadow-[var(--titleColor)]/20 
            transition-all duration-300
          "
        >
          <Plus size={24} strokeWidth={3} />
          <span>Add New Dish</span>
        </button>
      </div>
    </div>
  );
};

export default HeaderProducts;