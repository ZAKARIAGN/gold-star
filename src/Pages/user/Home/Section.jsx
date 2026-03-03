import React, { useEffect, useState } from "react";
import { GetAllProducts } from "../../../Services/ProductService";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Section = () => {
  const [dishes, setDishes] = useState([]);
  const [errMsg, setErrMsg] = useState(null);

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const data = await GetAllProducts(setErrMsg);
        setDishes(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDishes();
  }, []);

  return (
    <div className="flex flex-col items-center bg-[var(--mainBg)] text-white overflow-hidden">
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ duration: 1 }}
          style={{ fontFamily: "Esmarya" }}
          className="text-[var(--titleColor)] text-lg uppercase"
        >
          Our Creations
        </motion.p>
        <h1 style={{ fontFamily: "ZenithaClassic" }} className="text-6xl md:text-7xl">
          Signature{" "}
          <span className="bg-gradient-to-b from-yellow-200 via-yellow-500 to-yellow-800 bg-clip-text text-transparent">
            Dishes
          </span>
        </h1>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[var(--titleColor)] to-transparent mt-4"></div>
      </div>

      <div className="flex flex-wrap justify-center gap-x-10 gap-y-20 max-w-7xl px-6">
        {dishes.slice(0, 3).map((dishe, index) => {
          let img_url = "";
          if (dishe?.img) {
            img_url = dishe.img.startsWith("data:") || dishe.img.startsWith("http")
              ? dishe.img
              : `http://localhost:8000/${dishe.img}`;
          }

          return (
            <motion.div
              key={dishe.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group relative w-full sm:w-[350px] flex flex-col items-center"
            >
              <div className="relative w-full h-[450px] overflow-hidden rounded-t-2xl border-x border-t border-white/10 shadow-2xl">
                <div
                  style={{ backgroundImage: `url(${img_url})` }}
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110"
                ></div>
                
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--mainBg)] via-transparent to-transparent opacity-90"></div>

                <span className="absolute top-6 right-6 bg-black/40 backdrop-blur-md text-yellow-500 px-5 py-1.5 rounded-full text-xs font-black tracking-widest border border-yellow-500/20 shadow-xl">
                  {dishe.price} DH
                </span>
              </div>

                <div className="relative z-10 -mt-10 w-[90%] bg-zinc-900/90 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center shadow-2xl transition-all duration-500 group-hover:border-[var(--titleColor)]/50 group-hover:-translate-y-2">
                    <span className="text-[9px] tracking-[0.4em] uppercase text-yellow-600 font-bold mb-2 block">
                    {dishe.categories?.cat || "Chef's Special"}
                    </span>
                    <h3
                    style={{ fontFamily: "ZenithaClassic" }}
                    className="text-2xl text-white/95 group-hover:text-[var(--titleColor)] transition-colors"
                    >
                    {dishe.name}
                    </h3>
                    <div className="w-8 h-[1px] bg-yellow-600/30 mx-auto my-4 transition-all duration-500 group-hover:w-16 group-hover:bg-yellow-500"></div>
                    <p className="text-[11px] text-gray-400 font-light leading-relaxed italic line-clamp-2 px-2">
                    "{dishe.description}"
                    </p>
                    
                    <button className="mt-6 text-[10px] tracking-[0.3em] uppercase text-yellow-600 font-bold border-b border-yellow-600/0 hover:border-yellow-600 transition-all duration-300">
                    Discover Details
                    </button>
                </div>
              
              <div className="absolute -bottom-4 w-1/2 h-1/2 bg-yellow-600/10 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
         whileHover={{ scale: 1.05 }}
         whileTap={{ scale: 0.95 }}
      >
        <Link
            to={"/menu"}
            className="inline-block border border-[var(--titleColor)] w-72 rounded-full py-4 px-8 mt-32 mb-20 tracking-[0.4em] text-center text-sm font-bold text-[var(--titleColor)] overflow-hidden relative group transition-all duration-500"
            style={{ fontFamily: "Esmarya" }}
        >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-black">VIEW FULL MENU</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--titleColor)] to-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
        </Link>
      </motion.div>
    </div>
  );
};

export default Section;