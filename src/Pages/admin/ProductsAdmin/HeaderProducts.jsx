import React from "react";
import { Plus, Sparkles, ChefHat } from "lucide-react";
import { motion } from "framer-motion";

const HeaderProducts = ({ onAddClick }) => {
  return (
    <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-8 p-10 md:p-14 rounded-[3.5rem] bg-[#0A0A0A] border border-white/5 shadow-2xl mb-12 relative overflow-hidden group">
      
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-[100px] transition-all duration-1000 group-hover:bg-[#D4AF37]/10" />

      <div className="flex flex-col gap-4 relative z-10">
        <div className="flex items-center gap-3">
          <ChefHat size={16} className="text-[#D4AF37]" />
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#D4AF37]/60">Le Menu Signature</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl text-white font-serif leading-tight">
          Gestion des <span className="text-[#D4AF37] italic font-light">Plats</span>
        </h1>
        
        <div className="flex items-center gap-4">
          <div className="h-[1px] w-12 bg-[#D4AF37]/40" />
          <p className="text-gray-500 text-xs md:text-sm uppercase tracking-[0.2em] font-light">
            Orchestrez l'excellence culinaire de votre établissement.
          </p>
        </div>
      </div>

      <div className="flex items-center relative z-10">
        <button
          onClick={onAddClick}
          className="relative group p-[1px] overflow-hidden rounded-full transition-all duration-700 active:scale-95 w-full md:w-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#8B6508] via-[#FFD700] to-[#8B6508] animate-[shimmer_4s_infinite]" />
          
          <div className="relative bg-black rounded-full py-5 px-10 flex items-center justify-center gap-4 group-hover:bg-transparent transition-all duration-500 min-w-[240px]">
            <div className="bg-[#D4AF37] text-black p-1.5 rounded-full shadow-[0_0_15px_rgba(212,175,55,0.4)]">
              <Plus size={18} strokeWidth={3} />
            </div>
            <span className="uppercase text-[11px] font-black tracking-[0.3em] text-[#D4AF37] group-hover:text-black transition-all duration-500">
              Nouveau Chef-d'œuvre
            </span>
          </div>
        </button>
      </div>

    </div>
  );
};

export default HeaderProducts;