import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Utensils,
  ShoppingBag,
  Calendar,
  Menu as MenuIcon,
  X,
} from "lucide-react";

const SideBarAdmin = () => {
  const location = useLocation();
  const [isCollapse, setIsCollapse] = useState(false); // For Desktop
  const [isMobileOpen, setIsMobileOpen] = useState(false); // For Mobile

  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <Home size={18} /> },
    { name: "Dishes", path: "/admin/dishes", icon: <Utensils size={18} /> },
    { name: "Orders", path: "/admin/orders", icon: <ShoppingBag size={18} /> },
    { name: "Reservations", path: "/admin/reservations", icon: <Calendar size={18} /> },
  ];

  const toggleMobileMenu = () => setIsMobileOpen(!isMobileOpen);

  return (
    <>
      {/* MOBILE HAMBURGER BUTTON (Only visible on small screens) */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={toggleMobileMenu}
          className="p-2 bg-[var(--sideBarBgColor)] text-white rounded-md shadow-md"
        >
          {isMobileOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* MOBILE OVERLAY BACKDROP */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-40
          bg-[var(--sideBarBgColor)] text-white min-h-screen 
          flex flex-col shadow-lg transition-all duration-300
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          ${isCollapse ? "md:w-20" : "md:w-64"}
          w-64
        `}
      >
        {/* HEADER / TOGGLE */}
        <div className="h-20 flex items-center px-4 py-2 gap-3 border-b border-gray-700">
          <button
            onClick={() => setIsCollapse(!isCollapse)}
            className="hidden md:block text-gray-300 hover:text-white transition-colors"
          >
            {isCollapse ? <MenuIcon size={22}/> : <X size={22}/>}
          </button>
          
          {(!isCollapse || isMobileOpen) && (
            <h1 className="text-xl font-bold tracking-wide text-[var(--titleColor)] truncate">
              Admin Panel
            </h1>
          )}
        </div>

        {/* NAVIGATION */}
        <nav className="flex flex-col mt-6 gap-1 px-4">
          <p className={`text-gray-400 text-xs uppercase mb-2 px-4 ${isCollapse && 'md:hidden'}`}>
            Menu
          </p>
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-md transition-all
                ${location.pathname === item.path
                  ? "bg-[var(--sideBarHover)] text-[var(--titleColor)] font-semibold"
                  : "text-gray-300 hover:bg-gray-700/40 hover:text-white"
                }
                ${isCollapse ? "md:justify-center md:px-0" : ""}
              `}
            >
              <span className="shrink-0">{item.icon}</span>
              <span className={`${isCollapse ? "md:hidden" : "block"}`}>
                {item.name}
              </span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default SideBarAdmin;