import React from "react";
import img from "../../../assets/img/restaurant-interior.jpg";
import { motion } from "framer-motion";

export const Story = () => {
  return (
    <div className="flex justify-between h-screen p-20">
      <div className=" w-1/2 p-20 flex flex-col gap-10">
        <h1 className="text-6xl md:text-4xl">
          <h1 style={{ fontFamily: "ZenithaClassic" }}>A Passion Born in </h1>
          <span className="bg-gradient-to-b from-yellow-200 via-yellow-500 to-yellow-800 bg-clip-text text-transparent">
            2010
          </span>
        </h1>
        <div className="flex flex-col gap-4 text-[var(--WarmTaupe)]">
          <p>
            L'Étoile d'Or was born from the vision of our founding chef, Pierre
            Duval. After years spent in the finest Parisian establishments, he
            decided to create a place where tradition and modernity intertwine
            harmoniously.
          </p>
          <p>
            Our restaurant embodies the very essence of French gastronomy: a
            profound respect for ingredients, impeccable technique, and
            constantly renewed creativity.
          </p>
          <p>
            Today, our team of 25 passionate individuals perpetuates this
            philosophy, offering each guest a unique sensory experience that
            awakens the taste buds and nourishes the soul.
          </p>
        </div>
      </div>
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
    </div>
  );
};
