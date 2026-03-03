import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";
import Dropdown from "../DropDown";
import SideBarClientResponsive from "./SideBarClientResponsive";

const NavBarClient = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navBar = [
    { name: "HOME", path: "/user/home" },
    { name: "MENU", path: "/user/menu" },
    { name: "ABOUT", path: "/user/about" },
    { name: "RESERVATION", path: "/user/reservation" },
    { name: "CONTACT", path: "/user/contact" },
  ];

  const DropItems = [
    { name: "My Profile", path: "user/profil" },
    { name: "My Orders", path: "user/my-orders" },
    { name: "My Reservations", path: "user/my-reservation" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full bg-[var(--mainBg)] to-transparent px-6 md:px-16 py-4 transition-all duration-500">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2 hover:text-yellow-500 transition-colors"
            onClick={toggleMenu}
          >
            <Menu size={28} />
          </button>

          {/* Logo */}
          <Link
            to="user/home"
            className="flex items-center hover:scale-105 transition-transform"
          >
            <img
              src="./ChatGPT_Image_2_févr._2026__10_33_21-removebg-preview.png"
              alt="Logo"
              className="w-14 h-14 md:w-16 md:h-16 object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center">
            {navBar.map((item, index) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={index}
                  to={item.path}
                  className={`relative text-sm font-bold tracking-widest transition-all duration-300 hover:text-yellow-500 
                    ${isActive ? "text-yellow-500" : "text-gray-300"}`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-yellow-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex gap-4 md:gap-6 items-center">
            <div className="relative text-white cursor-pointer hover:text-yellow-500 transition-colors group">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-yellow-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-black">
                0
              </span>
            </div>

            <div className="border-l border-white/10 pl-4 h-8 flex items-center">
              <Dropdown DropItems={DropItems} />
            </div>

            <Link
              to="/menu"
              className="hidden sm:block bg-gradient-to-tr from-yellow-600 to-yellow-400 text-black px-7 py-2.5 rounded-full font-bold text-sm uppercase tracking-tighter shadow-lg hover:brightness-110 transition-all active:scale-95"
            >
              Order Now
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <SideBarClientResponsive
        isOpen={isOpen}
        navBar={navBar}
        toggleMenu={toggleMenu}
        currentPath={location.pathname}
      />
    </>
  );
};

export default NavBarClient;
