import React from "react";
import { Link } from "react-router-dom";
import { X, ChevronRight } from "lucide-react"; 

const SideBarClientResponsive = ({ isOpen, navBar, toggleMenu, currentPath }) => {
  return (
    <>
      {/* Overlay Background */}
      <div 
        className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-[55] transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={toggleMenu}
      />

      {/* Sidebar Panel */}
      <aside
        className={`fixed top-0 left-0 h-full w-[300px] bg-[#0f0f0f] z-[60] transform transition-transform duration-500 ease-in-out md:hidden shadow-[10px_0_30px_rgba(0,0,0,0.5)] border-r border-white/5
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex flex-col h-full p-8">
          {/* Header Sidebar */}
          <div className="flex justify-between items-center border-b border-white/10 pb-6 mb-8">
            <div className="flex flex-col">
              <span className="text-yellow-500 font-black text-2xl italic tracking-tighter">GOLDEN</span>
              <span className="text-white text-xs tracking-[0.3em] font-light">RESTAURANT</span>
            </div>
            <button onClick={toggleMenu} className="p-2 hover:bg-white/5 rounded-full transition-colors">
               <X className="text-gray-400 hover:text-white" size={24} />
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-col gap-2 flex-grow">
            {navBar.map((item, index) => {
              const isActive = currentPath === item.path;
              return (
                <Link
                  key={index}
                  to={item.path}
                  onClick={toggleMenu}
                  className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 ${
                    isActive 
                    ? "bg-yellow-500/10 text-yellow-500" 
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="text-lg font-bold tracking-wide">{item.name}</span>
                  {isActive && <ChevronRight size={18} />}
                </Link>
              );
            })}
          </nav>

          {/* Footer Sidebar */}
          <div className="mt-auto pt-6 border-t border-white/10">
            <Link
              to="/menu"
              onClick={toggleMenu}
              className="flex justify-center items-center w-full bg-gradient-to-r from-yellow-600 to-yellow-500 text-black py-4 rounded-2xl font-black uppercase tracking-widest shadow-[0_10px_20px_rgba(202,138,4,0.2)]"
            >
              Order Now
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SideBarClientResponsive;