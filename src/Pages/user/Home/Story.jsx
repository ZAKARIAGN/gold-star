import React from "react";
import img from "../../../assets/img/restaurant-interior.jpg";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export const Story = () => {
  return (
    <div className="flex bg-zinc-900/90 justify-between h-screen p-20">
      <div className="relative w-1/2 flex items-center">
        <div
          style={{ backgroundImage: `url(${img})` }}
          className="absolute right-7 h-[400px] w-[600px] bg-cover overflow-hidden rounded-xl"
        ></div>

        <div className="absolute bg-[var(--LightGold)] py-5 px-6 text-xl text-black rounded-xl right-1 text-center">
          <p className="flex flex-col">
            <span>Since</span> <span className="font-bold">2010</span>
          </p>
        </div>
      </div>
      <div className=" w-1/2 p-20 flex flex-col gap-10">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ duration: 1 }}
          style={{ fontFamily: "Esmarya" }}
          className="text-[var(--titleColor)] text-lg uppercase"
        >
          Our Story
        </motion.p>
        <h1
          style={{ fontFamily: "ZenithaClassic" }}
          className="text-6xl md:text-4xl"
        >
          A Passion for
          <span className="bg-gradient-to-b from-yellow-200 via-yellow-500 to-yellow-800 bg-clip-text text-transparent">
            Excellence
          </span>
        </h1>
        <div className="flex flex-col gap-4 text-[var(--WarmTaupe)]">
          <p>
            Since 2010, The Golden Star embodies the French art of living. Our
            starred chef, Pierre Duval, composes each dish like a work of art,
            blending tradition and modernity.
          </p>
          <p>
            Our ingredients, carefully selected from local producers, elevate an
            authentic and refined cuisine that celebrates the seasons.
          </p>
        </div>

        <div className="flex border-t border-b justify-between py-10 border-[var(--sideBarHover)]">
          <div className="text-center p-5">
            <h1 className="text-[var(--titleColor)] text-3xl">15</h1>
            <p className="text-[var(--WarmTaupe)]">Years of Excellence</p>
          </div>
          <div className="text-center p-5">
            <h1 className="text-[var(--titleColor)] text-3xl flex items-center gap-2">
              2 <Star/>
            </h1>
            <p className="text-[var(--WarmTaupe)]">Michelin Stars</p>
          </div>
          <div className="text-center p-5">
            <h1 className="text-[var(--titleColor)] text-3xl">50k+</h1>
            <p className="text-[var(--WarmTaupe)]">Happy Guests</p>
          </div>
        </div>
      </div>
    </div>
  );
};
