import React, { useEffect, useState, useMemo } from "react";
import {
  GetAllProducts,
  SearchProduct,
} from "../../../Services/ProductService";
import { motion, AnimatePresence } from "framer-motion";

const AllDishes = () => {
  const [dishes, setDishes] = useState([]);
  const [searchDishes, setSearchDishes] = useState([]);
  const [tri, setTri] = useState("");
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState(null);
  const [query, setQuery] = useState("");
  const [filterCategories, setFilterCategories] = useState("");

  // Fetch all dishes
  useEffect(() => {
    const fetchDishes = async () => {
      try {
        setLoading(true);
        const data = await GetAllProducts(setErrMsg);
        setDishes(data || []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDishes();
  }, []);

  const dataSource = query.trim() === "" ? dishes : searchDishes;

  // Final filtered and sorted dishes
  const finalDishes = useMemo(() => {
    let result = [...dataSource];

    if (filterCategories !== "") {
      // Filter ignoring spaces and case
      result = result.filter(
        (dishe) =>
          dishe.categories?.cat?.replace(/\s+/g, "").toLowerCase() ===
          filterCategories.replace(/\s+/g, "").toLowerCase(),
      );
    }

    // Sorting
    return result.sort((a, b) => {
      switch (tri) {
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        default:
          return 0;
      }
    });
  }, [dataSource, filterCategories, tri]);

  // Search handler
  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim() === "") {
      setSearchDishes([]);
      return;
    }

    try {
      setLoading(true);
      const data = await SearchProduct(value, setErrMsg);
      setSearchDishes(data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--mainBg)] text-white">
      {/* Search & Sort */}
      <div className="flex gap-2 m-10 px-20 items-center justify-center border-b-2 border-[var(--sideBarHover)] pb-5">
        <input
          type="text"
          placeholder="Search for dish..."
          className="w-3/4 border border-[var(--sideBarHover)] rounded-md py-2 px-5 text-sm bg-transparent outline-none focus:border-[var(--LightGold)]"
          value={query}
          onChange={handleSearch}
        />
        <select
          className="w-1/6 border border-[var(--sideBarHover)] rounded-md py-2 px-2 text-sm text-white bg-black outline-none cursor-pointer"
          onChange={(e) => setTri(e.target.value)}
          value={tri}
        >
          <option value="">Sort by</option>
          <option value="name-asc">Nom A-Z</option>
          <option value="name-desc">Nom Z-A</option>
          <option value="price-asc">Price Asc</option>
          <option value="price-desc">Price Desc</option>
        </select>
      </div>

      {/* Categories */}
      <Categories
        filterCategories={filterCategories}
        setFilterCategories={setFilterCategories}
      />

      {/* Dishes */}
      <div className="flex flex-wrap justify-center gap-x-10 gap-y-20 max-w-7xl mx-auto px-6 my-10">
        <AnimatePresence mode="popLayout">
          {loading ? (
            <div className="w-full text-center text-gray-400 py-20 text-lg">
              Loading dishes...
            </div>
          ) : finalDishes.length === 0 ? (
            <div className="w-full text-center text-gray-400 py-20 text-lg">
              No dishes found.
            </div>
          ) : (
            finalDishes.map((dishe) => {
              const img_url =
                dishe?.img?.startsWith("data:") ||
                dishe?.img?.startsWith("http")
                  ? dishe.img
                  : `http://localhost:8000/${dishe.img}`;

              return (
                <motion.div
                  layout
                  key={dishe.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative w-full sm:w-[350px] flex flex-col items-center"
                >
                  <div className="relative w-full h-[450px] overflow-hidden rounded-t-2xl border-x border-t border-white/10 shadow-2xl">
                    <div
                      style={{ backgroundImage: `url(${img_url})` }}
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110"
                    ></div>
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--mainBg)] via-transparent to-transparent opacity-90"></div>
                    <span className="absolute top-6 right-6 bg-black/40 backdrop-blur-md text-yellow-500 px-5 py-1.5 rounded-full text-xs font-black tracking-widest border border-yellow-500/20">
                      {dishe.price} DH
                    </span>
                  </div>

                  <div className="relative z-10 -mt-10 w-[90%] bg-zinc-900/90 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center shadow-2xl transition-all duration-500 group-hover:border-[var(--titleColor)]/50 group-hover:-translate-y-2">
                    <span className="text-[9px] tracking-[0.4em] uppercase text-yellow-600 font-bold mb-2 block">
                      {dishe.categories?.cat || "Chef's Special"}
                    </span>
                    <h3 className="text-2xl text-white/95 group-hover:text-[var(--titleColor)] transition-colors">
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
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Categories = ({ filterCategories, setFilterCategories }) => {
  const categoriesMap = {
    All: "All",
    MainDishes: "Main Dishes",
    SideDishes: "Side Dishes",
    FastFood: "Fast Food",
    Salads: "Salads",
    Desserts: "Desserts",
    Drinks: "Drinks",
    Pizzas: "Pizzas",
  };

  return (
    <div className="flex flex-wrap gap-4 w-full px-20 text-sm items-center justify-center pb-5 border-b-2 border-[var(--sideBarHover)]">
      {Object.keys(categoriesMap).map((cat) => {
        const isActive =
          (cat === "All" && filterCategories === "") ||
          filterCategories === cat;
        return (
          <button
            key={cat}
            onClick={() => setFilterCategories(cat === "All" ? "" : cat)}
            className={`rounded-xl border min-w-[110px] px-4 py-1.5 transition-all duration-300 ${
              isActive
                ? "bg-[var(--LightGold)] text-black border-[var(--LightGold)]"
                : "border-[var(--sideBarHover)] text-[var(--WarmTaupe)] hover:text-white hover:border-[var(--LightGold)]"
            }`}
          >
            {categoriesMap[cat]}
          </button>
        );
      })}
    </div>
  );
};

export default AllDishes;
