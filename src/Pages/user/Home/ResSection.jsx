import { Calendar, Clock, UserRound } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ResSection = () => {
  const steps = [
    {
      icon: <Calendar className="text-white size-7" strokeWidth={2.5} />,
      title: "Choose the Date",
      desc: "Select the perfect day for your dining experience",
      color: "from-[#BF953F] to-[#B38728]",
      glow: "bg-[#D4AF37]/30",
    },
    {
      icon: <Clock className="text-white size-7" strokeWidth={2.5} />,
      title: "Select the Time",
      desc: "Lunch or dinner, according to your preference",
      color: "from-[#BF953F] to-[#B38728]",
      glow: "bg-[#D4AF37]/30",
    },
    {
      icon: <UserRound className="text-white size-7" strokeWidth={2.5} />,
      title: "Number of Guests",
      desc: "Whether a couple or a group, we welcome you",
      color: "from-[#BF953F] to-[#B38728]",
      glow: "bg-[#D4AF37]/30",
    },
  ];

  return (
    <div className="flex flex-col items-center py-24 px-4">
      <div className="flex flex-col items-center gap-6 mb-16">
        <h1
          style={{ fontFamily: "ZenithaClassic" }}
          className="text-6xl md:text-5xl text-center leading-tight"
        >
          Live an{" "}
          <span className="bg-gradient-to-b from-yellow-200 via-yellow-500 to-yellow-800 bg-clip-text text-transparent">
            Unforgettable
          </span>{" "}
          Experience
        </h1>
        <p className="text-center text-[var(--WarmTaupe)] max-w-[600px] text-xl leading-relaxed">
          Book your table and let yourself be transported on a gastronomic
          journey where every detail matters.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-9 w-full max-w-7xl">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ y: -12 }}
            className="group relative flex flex-1 min-w-[300px] flex-col gap-6 items-center border border-[var(--sideBarHover)] 
                       rounded-2xl py-12 px-8 bg-white/5 backdrop-blur-sm
                       transition-all duration-500 cursor-pointer
                       hover:border-[var(--titleColor)]/40 hover:bg-white/10
                       hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] 
                       hover:shadow-[var(--titleColor)]/10"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-amber-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div
                className={`relative p-5 rounded-full bg-gradient-to-tr ${step.color} 
                              shadow-[0_10px_20px_rgba(245,158,11,0.3)] 
                              group-hover:scale-110 group-hover:rotate-[10deg] transition-transform duration-500`}
              >
                {step.icon}
              </div>
            </div>
            <div className="text-center space-y-4">
              <h1
                className="text-2xl font-bold text-[var(--titleColor)]/90 
                             group-hover:text-[var(--titleColor)] transition-colors duration-300"
              >
                {step.title}
              </h1>
              <p className="text-[var(--WarmTaupe)] leading-relaxed text-base">
                {step.desc}
              </p>
            </div>
            <div
              className={`absolute bottom-0 h-1 w-0 bg-gradient-to-r ${step.color} 
                            rounded-full transition-all duration-700 group-hover:w-2/3`}
            />
          </motion.div>
        ))}
      </div>
      <motion.div
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <Link
          to={"/reservation"}
          className="inline-block border border-[var(--titleColor)] w-72 rounded-full py-4 px-8 mt-32 mb-20 tracking-[0.4em] text-center text-sm font-bold text-[var(--titleColor)] overflow-hidden relative group transition-all duration-500 shadow-lg hover:shadow-[var(--titleColor)]/40"
          style={{ fontFamily: "Esmarya" }}
        >

          <span className="relative z-10 text-white group-hover:text-black transition-colors duration-500">
            BOOK NOW
          </span>

          <div
            className="absolute inset-0 bg-gradient-to-r from-[var(--titleColor)] to-[#D4AF37] 
                    translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500"
          ></div>

          <div className="absolute inset-0 group-hover:opacity-0 transition-opacity duration-500"></div>
        </Link>
      </motion.div>
    </div>
  );
};

export default ResSection;
