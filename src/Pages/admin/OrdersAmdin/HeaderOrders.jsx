import React from "react";
import { Download, Plus } from "lucide-react";

const HeaderOrders = () => {
  return (
    <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 p-6 md:p-8 rounded-2xl animate-slideUp border-b border-gray-800">
      <div className="flex flex-col gap-2">
        <h1
          className="text-3xl md:text-5xl text-[var(--titleColor)] font-bold tracking-tight"
          style={{ fontFamily: "Ralgine, sans-serif" }}
        >
          Orders Management
        </h1>
        <p className="text-gray-400 text-sm md:text-base max-w-md">
          Monitor real-time sales, track shipping, and manage customer requests.
        </p>
      </div>
    </div>
  );
};

export default HeaderOrders;