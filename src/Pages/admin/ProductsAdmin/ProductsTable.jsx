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
  Layers,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Utensils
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
  const itemsPerPage = 7;

  useEffect(() => {
    const fetchProduits = async () => {
      setLoading(true);
      try {
        const data = await GetAllProducts(setErr);
        setProduits(data);
      } catch {
        toast.error("Erreur lors du chargement");
      } finally {
        setLoading(false);
      }
    };
    fetchProduits();
  }, [refresh]);

  const dataSource = query.trim() === "" ? Produits || [] : productsSearched || [];

  const filteredProduits = dataSource.filter((Produit) => {
    const matchCategorie = !filtreCategory || Produit.categories.cat === filtreCategory;
    const matchStatus = !filterStatus || Produit.status === filterStatus;
    return matchCategorie && matchStatus;
  });

  const sortedProduits = [...filteredProduits].sort((a, b) => {
    switch (tri) {
      case "price-asc": return a.price - b.price;
      case "price-desc": return b.price - a.price;
      case "name-asc": return a.name.localeCompare(b.name);
      case "name-desc": return b.name.localeCompare(a.name);
      default: return 0;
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
    } catch (err) { console.log(err); }
  };

  const handdleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce plat ?")) return;
    try {
      await DeleteProduct(id, setErr);
      setRefresh((prev) => !prev);
      toast.success("Plat supprimé de la carte");
    } catch { toast.error("Erreur lors de la suppression"); }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-96 gap-6">
        <div className="relative">
          <div className="w-16 h-16 border-2 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin"></div>
          <Sparkles className="absolute inset-0 m-auto text-[#D4AF37] animate-pulse" size={20} />
        </div>
        <p className="text-[#D4AF37]/60 font-black text-[10px] uppercase tracking-[0.4em]">Préparation du Menu...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row gap-6 px-2">
        <div className="w-full lg:w-1/3">
          <div className="relative group">
            <input
              type="text"
              value={query}
              onChange={handdleSearch}
              placeholder="Rechercher l'excellence..."
              className="w-full bg-[#0A0A0A] text-white border border-white/10 rounded-2xl px-12 py-4 focus:border-[#D4AF37]/40 outline-none transition-all font-light"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]/40 group-hover:text-[#D4AF37] transition-colors" size={18} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full lg:w-2/3">
          {[
            { value: filtreCategory, setter: setFiltreCategory, options: ["MainDishes", "SideDishes", "Salads", "FastFood", "Desserts", "Drinks", "Pizzas"], label: "Toutes Catégories" },
            { value: filterStatus, setter: setFilterStatus, options: ["available", "unavailable"], label: "Tous les Statuts" },
            { value: tri, setter: setTri, options: [{v: "name-asc", l: "Nom A-Z"}, {v: "price-asc", l: "Prix Croissant"}, {v: "price-desc", l: "Prix Décroissant"}], label: "Trier par", isTri: true }
          ].map((filter, idx) => (
            <div key={idx} className="relative">
              <select
                value={filter.value}
                onChange={(e) => { filter.setter(e.target.value); setCurrentPage(1); }}
                className="w-full bg-[#0A0A0A] border border-white/10 text-gray-400 rounded-2xl p-4 text-xs font-black uppercase tracking-widest outline-none focus:border-[#D4AF37]/40 transition-all cursor-pointer appearance-none"
              >
                <option value="" className="bg-black text-gray-500">{filter.label}</option>
                {filter.options.map((opt) => (
                  <option key={filter.isTri ? opt.v : opt} value={filter.isTri ? opt.v : opt} className="bg-black text-white">
                    {filter.isTri ? opt.l : opt}
                  </option>
                ))}
              </select>
              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF37]/30 pointer-events-none rotate-90" size={14} />
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:block overflow-hidden bg-[#0A0A0A] rounded-[2.5rem] border border-white/5 shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/[0.02] text-[#D4AF37]/50 text-[9px] uppercase font-black tracking-[0.3em] border-b border-white/5">
            <tr>
              <th className="px-10 py-7">Chef-d'œuvre</th>
              <th className="px-10 py-7">Catégorie</th>
              <th className="px-10 py-7 text-center">Tarification</th>
              <th className="px-10 py-7 text-center">Statut Cuisine</th>
              <th className="px-10 py-7 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.03]">
            {currentProduits.map((P) => (
              <tr key={P.id} className="hover:bg-white/[0.01] transition-all group">
                <td className="px-10 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] flex items-center justify-center text-[#D4AF37]/40 group-hover:text-[#D4AF37] transition-colors border border-white/5">
                        <Utensils size={16} />
                    </div>
                    <span className="text-white font-serif text-lg tracking-wide group-hover:text-[#D4AF37] transition-colors">{P.name}</span>
                  </div>
                </td>
                <td className="px-10 py-6">
                  <span className="flex items-center gap-2 text-gray-500 font-bold text-[10px] uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/40" />
                    {P.categories.cat}
                  </span>
                </td>
                <td className="px-10 py-6 text-center">
                  <span className="text-white font-light text-xl tracking-tighter italic">{P.price} <small className="text-[10px] text-[#D4AF37] not-italic font-black">DH</small></span>
                </td>
                <td className="px-10 py-6 text-center">
                  <span className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border ${P.status === "available" ? "border-green-500/20 text-green-500 bg-green-500/5" : "border-red-500/20 text-red-500 bg-red-500/5"}`}>
                    {P.status === "available" ? "Disponible" : "Épuisé"}
                  </span>
                </td>
                <td className="px-10 py-6">
                  <div className="flex justify-end gap-3">
                    <button onClick={() => onEdit(P)} className="p-3 bg-white/[0.03] text-gray-500 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 border border-white/5 rounded-2xl transition-all">
                      <Pencil size={16} />
                    </button>
                    <button onClick={() => handdleDelete(P.id)} className="p-3 bg-white/[0.03] text-gray-500 hover:text-red-500 hover:border-red-500/30 border border-white/5 rounded-2xl transition-all">
                      <Trash size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden grid grid-cols-1 gap-6">
        {currentProduits.map((P) => (
          <div key={P.id} className="bg-[#0A0A0A] p-7 rounded-[2.5rem] border border-white/5 shadow-xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#D4AF37]/5 blur-3xl" />
            <div className="flex justify-between items-start relative z-10">
              <div>
                <h3 className="text-white font-serif text-xl">{P.name}</h3>
                <p className="text-[#D4AF37]/50 text-[9px] flex items-center gap-2 mt-2 font-black uppercase tracking-[0.2em]">
                  <Layers size={10} /> {P.categories.cat}
                </p>
              </div>
              <p className="text-white font-light text-2xl italic">{P.price}<span className="text-[10px] text-[#D4AF37] not-italic ml-1 font-black">DH</span></p>
            </div>
            <div className="flex items-center justify-between pt-2 relative z-10">
              <span className={`px-5 py-2 rounded-full text-[8px] font-black uppercase tracking-widest border ${P.status === "available" ? "border-green-500/20 text-green-500" : "border-red-500/20 text-red-500"}`}>
                {P.status === "available" ? "Disponible" : "Épuisé"}
              </span>
              <div className="flex gap-3">
                <button onClick={() => onEdit(P)} className="p-4 bg-white/[0.03] border border-white/5 text-[#D4AF37] rounded-2xl">
                  <Pencil size={18} />
                </button>
                <button onClick={() => handdleDelete(P.id)} className="p-4 bg-white/[0.03] border border-white/5 text-red-500 rounded-2xl">
                  <Trash size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center items-center gap-4 py-8">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(prev => prev - 1)}
          className="p-4 bg-[#0A0A0A] border border-white/10 rounded-2xl text-[#D4AF37] hover:border-[#D4AF37]/50 disabled:opacity-20 transition-all shadow-2xl"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex gap-3">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-12 h-12 rounded-2xl text-[10px] font-black tracking-widest transition-all duration-500 ${currentPage === i + 1 ? "bg-[#D4AF37] text-black shadow-[0_0_20px_rgba(212,175,55,0.3)]" : "bg-[#0A0A0A] text-gray-500 border border-white/10 hover:border-[#D4AF37]/40"}`}
            >
              {String(i + 1).padStart(2, '0')}
            </button>
          ))}
        </div>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(prev => prev + 1)}
          className="p-4 bg-[#0A0A0A] border border-white/10 rounded-2xl text-[#D4AF37] hover:border-[#D4AF37]/50 disabled:opacity-20 transition-all shadow-2xl"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default ProductsTable;