import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const Dropdown = ({ DropItems }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="bg-gray-900 text-white px-4 py-2 rounded hover:bg-gray-800 focus:outline-none"
      >
        Dropdown
      </button>

      {isOpen && (
        <div className="absolute mt-2 w-48 bg-gray-900 border border-gray-700 rounded shadow-lg z-10">
          {DropItems.map((item, index) => {
            let textColor = "text-white hover:bg-gray-800"; // default
            if (item.type === "admin")
              textColor = "text-yellow-500 hover:bg-gray-800";
            if (item.type === "signout")
              textColor = "text-red-500 hover:bg-gray-800";

            return (
              <Link
                key={index}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 ${textColor}`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
