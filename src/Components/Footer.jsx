import React from "react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { FaLocationDot, FaPhone, FaEnvelope } from "react-icons/fa6";
import { FaClock } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0f0f0f] text-gray-300 px-8 md:px-20 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-serif text-[#d4af37] mb-4">
            The Golden Star
          </h2>
          <p className="text-sm leading-6">
            A unique gastronomic experience where tradition
            and innovation meet to awaken your senses.
          </p>

          <div className="flex gap-4 mt-6">
            <div className="border border-gray-700 p-3 rounded-full hover:bg-[#d4af37] hover:text-black transition">
              <FaInstagram />
            </div>
            <div className="border border-gray-700 p-3 rounded-full hover:bg-[#d4af37] hover:text-black transition">
              <FaFacebookF />
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-white text-lg mb-6">Navigation</h3>
          <ul className="space-y-3 text-sm">
            <li className="text-[var(--WarmTaupe)] cursor-pointer transition">Home</li>
            <li className="text-[var(--WarmTaupe)] cursor-pointer transition">Our Menu</li>
            <li className="text-[var(--WarmTaupe)] cursor-pointer transition">About</li>
            <li className="text-[var(--WarmTaupe)] cursor-pointer transition">Reservation</li>
            <li className="text-[var(--WarmTaupe)] cursor-pointer transition">Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-lg mb-6">Contact</h3>
          <div className="space-y-4 text-sm">
            <p className="flex items-start gap-3 text-[var(--WarmTaupe)]">
              <FaLocationDot className="mt-1" />
              42 Avenue des Champs-Élysées, 75008 Paris
            </p>

            <p className="flex items-center gap-3 text-[var(--WarmTaupe)]">
              <FaPhone />
              +33 1 42 56 78 90
            </p>

            <p className="flex items-center gap-3 text-[var(--WarmTaupe)]">
              <FaEnvelope />
              contact@letoiledor.fr
            </p>
          </div>
        </div>

        {/* Hours */}
        <div>
          <h3 className="text-white text-lg mb-6">Hours</h3>

          <div className="border border-gray-700 rounded-lg p-4 mb-4">
            <p className="flex items-center gap-2 mb-2 text-sm">
              <FaClock className="text-[var(--WarmTaupe)]" />
              Tuesday - Saturday
            </p>
            <span className="block text-sm">12:00 PM - 2:30 PM</span>
            <span className="block text-sm">7:00 PM - 10:30 PM</span>
          </div>

          <div className="border border-gray-700 rounded-lg p-4">
            <p className="text-sm mb-2">Sunday - Monday</p>
            <span className="text-[var(--WarmTaupe)] text-sm">Closed</span>
          </div>
        </div>

      </div>
    </footer>
  );
}