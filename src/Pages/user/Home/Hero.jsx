import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroBg from "../../../assets/img/hero-restaurant.jpg";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      <motion.div
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.5 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      ></motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black"></div>

      <div className="relative z-10 text-center flex flex-col gap-8 items-center max-w-4xl px-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ fontFamily: "Esmarya" }}
          className="text-[var(--titleColor)] text-2xl tracking-[0.4em] uppercase"
        >
          Fine Dining Restaurant
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{ fontFamily: "ZenithaClassic" }}
          className="text-7xl md:text-9xl leading-tight text-white"
        >
          The Golden <br />
          <span className="bg-gradient-to-b from-yellow-200 via-yellow-500 to-yellow-800 bg-clip-text text-transparent">
            Star
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-zinc-400 text-lg md:text-xl max-w-2xl font-light italic leading-relaxed"
        >
          A symphony of flavors where French culinary art meets excellence.
          Every dish tells a story, every bite is an emotion.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex flex-col md:flex-row gap-6 mt-6"
        >
          <Link
            to={"/reservation"}
            className="relative group overflow-hidden bg-[var(--titleColor)] px-10 py-4 rounded-full text-black font-bold tracking-[0.1em] transition-all duration-300"
          >
            <span className="relative z-10">BOOK A TABLE</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </Link>
          <Link
            to={"/menu"}
            className="border border-[var(--titleColor)] text-[var(--titleColor)] px-10 py-4 rounded-full font-bold tracking-[0.1em] hover:bg-[var(--titleColor)] hover:text-black transition-all duration-300"
          >
            EXPLORE THE MENU
          </Link>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-10 text-[var(--titleColor)]"
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
        </svg>
      </motion.div>
    </section>
  );
};

export default Hero;
