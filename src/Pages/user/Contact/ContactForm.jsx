import React, { useState } from "react";

const ContactForm = () => {
    const [loading,setLoading] = useState(false);
  return (
    <div className="flex justify-center items-center min-h-screen p-4 w-1/2">
      <form className="flex flex-col gap-6 border-3 w-full max-w-lg p-8 border-[#544A40]/20 rounded-2xl shadow-2xl">
        
        {/* Header Section */}
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Send us a message</h1>
          <p className="text-sm text-gray-500">We'll get back to you within 24 hours.</p>
        </div>

        <div className="flex flex-col gap-4">
          {/* Name Row: Responsive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold ml-1">First Name</label>
              <input
                type="text"
                placeholder="John"
                className="w-full bg-[#1a1612] border-2 rounded-lg border-[#544A40]  px-4 py-2.5 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/10 outline-none transition-all duration-200"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold ml-1">Last Name</label>
              <input
                type="text"
                placeholder="Doe"
                className="w-full  bg-[#1a1612] border-2 rounded-lg border-[#544A40] px-4 py-2.5 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/10 outline-none transition-all duration-200"
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold ml-1">Email Address</label>
            <input
              type="email"
              placeholder="john@example.com"
              className="w-full border-2 bg-[#1a1612] rounded-lg border-[#544A40]  px-4 py-2.5 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/10 outline-none transition-all duration-200"
            />
          </div>

          {/* Subject Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold ml-1">Subject</label>
            <input
              type="text"
              placeholder="How can we help?"
              className="w-full border-2 bg-[#1a1612] rounded-lg border-[#544A40]  px-4 py-2.5 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/10 outline-none transition-all duration-200"
            />
          </div>

          {/* Message Area */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold ml-1">Your Message</label>
            <textarea
              rows="4"
              placeholder="Type your message here..."
              className="w-full border-2 rounded-lg border-[#544A40]  bg-[#1a1612] px-4 py-2.5 focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/10 outline-none transition-all duration-200 resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full mt-6 py-3 rounded-xl font-semibold transition-all duration-300 
        ${
          loading
            ? "bg-gray-600 cursor-not-allowed"
            : "bg-amber-400 hover:bg-amber-500 hover:scale-[1.02]"
        }`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <svg
                  className="animate-spin h-5 w-5 text-black"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
                Creation...
              </div>
            ) : (
              "Send Message"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;