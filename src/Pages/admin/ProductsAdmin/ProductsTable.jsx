import React, { useContext, useEffect, useState } from "react";
import { Context } from "../../../Context/ContextProvider";
import {
  DeleteProduct,
  GetAllProducts,
  SearchProduct,
} from "../../../Services/ProductService";
import {
  ChevronFirst,
  ChevronLast,
  Pencil,
  Trash,
  Search,
  Filter,
  Layers,
} from "lucide-react";
import Input from "../../../Components/Input";
import { toast } from "react-toastify";

const ProductsTable = ({ onEdit }) => {
  const { Produits, setProduits, refresh, setRefresh } = useContext(Context);
  const [productsSearched, setProductsSearched] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState({});
  const [filtreCategory, setFiltreCategory] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [query, setQuery] = useState("");
  const [tri, setTri] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // Slightly fewer for better card display

  useEffect(() => {
    const fetchProduits = async () => {
      setLoading(true);
      try {
        const data = await GetAllProducts(setErr);
        setProduits(data);
      } catch {
        toast.error("Error loading products");
      } finally {
        setLoading(false);
      }
    };
    fetchProduits();
  }, [refresh]);

  const dataSource =
    query.trim() === "" ? Produits || [] : productsSearched || [];

  const filteredProduits = dataSource.filter((Produit) => {
    const matchCategorie =
      !filtreCategory || Produit.categories.cat === filtreCategory;
    const matchStatus = !filterStatus || Produit.status === filterStatus;
    return matchCategorie && matchStatus;
  });

  const sortedProduits = [...filteredProduits].sort((a, b) => {
    switch (tri) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "name-desc":
        return b.name.localeCompare(a.name);
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedProduits.length / itemsPerPage);
  const currentProduits = sortedProduits.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handdleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.trim() === "") {
      setProductsSearched([]);
      return;
    }
    try {
      const data = await SearchProduct(value, setErr);
      setProductsSearched(data);
    } catch (err) {
      console.log(err);
    }
  };

  const handdleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this dish?")) return;
    try {
      await DeleteProduct(id, setErr);
      setRefresh((prev) => !prev);
    } catch {
      toast.error("Error deleting dish");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[var(--titleColor)]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* SEARCH & FILTERS BAR */}
      <div className="flex flex-col lg:flex-row gap-4 px-2">
        <div className="w-full lg:w-1/3">
          <Input
            type="text"
            value={query}
            onChange={handdleSearch}
            placeholder="Search dishes..."
            icon={<Search size={18} />}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full lg:w-2/3">
          <select
            value={filtreCategory}
            onChange={(e) => {
              setFiltreCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-[#1d1609] border border-gray-700 text-white rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-[var(--titleColor)]"
          >
            <option value="">All Categories</option>
            {[
              "MainDishes",
              "SideDishes",
              "Salads",
              "FastFood",
              "Desserts",
              "Drinks",
              "Pizzas",
            ].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => {
              setFilterStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-[#1d1609] border border-gray-700 text-white rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-[var(--titleColor)]"
          >
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>

          <select
            value={tri}
            onChange={(e) => {
              setTri(e.target.value);
              setCurrentPage(1);
            }}
            className="bg-[#1d1609] border border-gray-700 text-white rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-[var(--titleColor)]"
          >
            <option value="">Sort By</option>
            <option value="name-asc">A-Z</option>
            <option value="price-asc">Price: Low-High</option>
            <option value="price-desc">Price: High-Low</option>
          </select>
        </div>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block overflow-hidden bg-[var(--sideBarBgColor)] rounded-2xl border border-gray-800">
        <table className="w-full text-left">
          <thead className="bg-[#2a1f0f] text-gray-400 text-xs uppercase font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4">Dish Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4 text-center">Price</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2f250f]">
            {currentProduits.map((P) => (
              <tr
                key={P.id}
                className="hover:bg-[#261c0b] transition-colors group"
              >
                <td className="px-6 py-5 text-white font-bold">{P.name}</td>
                <td className="px-6 py-5 text-gray-400">
                  <span className="flex items-center gap-2">
                    <Layers size={14} className="text-[var(--titleColor)]" />
                    {P.categories.cat}
                  </span>
                </td>
                <td className="px-6 py-5 text-center text-[var(--titleColor)] font-black text-lg">
                  ${P.price}
                </td>
                <td className="px-6 py-5 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${P.status === "available" ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}
                  >
                    {P.status}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => onEdit(P)}
                      className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-all"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handdleDelete(P.id)}
                      className="p-2 hover:bg-red-500/10 rounded-lg text-red-500 transition-all"
                    >
                      <Trash size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARD GRID */}
      <div className="md:hidden grid grid-cols-1 gap-4">
        {currentProduits.map((P) => (
          <div
            key={P.id}
            className="bg-[var(--sideBarBgColor)] p-4 rounded-2xl border border-gray-800 space-y-4"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-white font-bold text-lg">{P.name}</h3>
                <p className="text-gray-500 text-xs flex items-center gap-1">
                  <Layers size={12} /> {P.categories.cat}
                </p>
              </div>
              <p className="text-[var(--titleColor)] font-black text-xl">
                ${P.price}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span
                className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${P.status === "available" ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}
              >
                {P.status}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(P)}
                  className="p-3 bg-gray-800 rounded-xl text-white"
                >
                  <Pencil size={18} />
                </button>
                <button
                  onClick={() => handdleDelete(P.id)}
                  className="p-3 bg-red-500/10 rounded-xl text-red-500"
                >
                  <Trash size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-2 py-8">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(1)}
          className="p-2 bg-gray-800 rounded-lg text-white disabled:opacity-20"
        >
          <ChevronFirst size={20} />
        </button>

        <div className="flex gap-1 overflow-x-auto max-w-[150px] md:max-w-none">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`min-w-[36px] h-9 rounded-lg text-sm font-bold transition-all ${currentPage === i + 1 ? "bg-[var(--titleColor)] text-black" : "bg-gray-800 text-gray-400"}`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(totalPages)}
          className="p-2 bg-gray-800 rounded-lg text-white disabled:opacity-20"
        >
          <ChevronLast size={20} />
        </button>
      </div>
    </div>
  );
};

export default ProductsTable;
