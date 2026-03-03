import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <>
    <div className="bg-zinc-900/90 flex flex-col items-center gap-4 pt-40 pb-20 text-center">
      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.1em" }}
        whileInView={{ opacity: 1, letterSpacing: "0.4em" }}
        transition={{ duration: 1 }}
        style={{ fontFamily: "Esmarya" }}
        className="text-[var(--titleColor)] text-md uppercase"
      >
        Contact Us
      </motion.p>

      <h1
        style={{ fontFamily: "ZenithaClassic" }}
        className="text-6xl md:text-5xl"
      >
        Let's Stay in Contact{" "}
      </h1>
    </div>
    </>
  );
};

export default Hero;
