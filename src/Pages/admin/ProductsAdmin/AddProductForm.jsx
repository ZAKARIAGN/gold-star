import React, { useContext, useState } from "react";
import Input from "../../../Components/Input";
import { AddProduct } from "../../../Services/ProductService";
import ErrMsg from "../../../Components/ErrMsg";
import { Context } from "../../../Context/ContextProvider";
import { X, Upload, UtensilsCrossed } from "lucide-react";

const AddProductForm = ({ onClose }) => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    img: "",
    status: "",
    cat_id: "",
  });
  const { setRefresh } = useContext(Context);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState({});
  const [imagePreview, setImagePreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "img") {
      const file = files[0];
      if (file) {
        if (!file.type.startsWith("image/")) {
          setErr({ ...err, img: ["Please select a valid image file"] });
          return;
        }
        if (file.size > 2 * 1024 * 1024) {
          setErr({ ...err, img: ["Image size must be less than 2MB"] });
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          setProduct({ ...product, img: reader.result });
          setImagePreview(reader.result);
          const newErr = { ...err };
          delete newErr.img;
          setErr(newErr);
        };
        reader.readAsDataURL(file);
      }
    } else {
      setProduct({ ...product, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      setErr({});
      await AddProduct(product, setErr, onClose);
      setRefresh((prev) => !prev);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-[100] p-2 md:p-4">
      <div className="bg-[var(--mainBg)] border border-[var(--borderColor)] w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[95vh] animate-in fade-in zoom-in duration-200">
        
        {/* HEADER */}
        <div className="flex justify-between items-center p-5 border-b border-[var(--borderColor)]">
          <div className="flex items-center gap-3">
            <div className="bg-[var(--titleColor)]/10 p-2 rounded-lg">
              <UtensilsCrossed size={20} className="text-[var(--titleColor)]" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
              Add New Dish
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* SCROLLABLE FORM BODY */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-5 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
            
            {/* Name */}
            <div className="space-y-1.5">
              <Input
                type="text"
                name="name"
                placeholder="e.g. Grilled Salmon"
                value={product.name}
                onChange={handleChange}
                LabelName="Dish Name"
              />
              <ErrMsg msg={err.name?.[0]} />
            </div>

            {/* Price */}
            <div className="space-y-1.5">
              <Input
                type="number"
                name="price"
                placeholder="0.00"
                value={product.price}
                onChange={handleChange}
                LabelName="Price (DH)"
              />
              <ErrMsg msg={err.price?.[0]} />
            </div>

            {/* Description */}
            <div className="md:col-span-2 space-y-1.5">
              <label className="text-sm font-semibold text-gray-400">Description</label>
              <textarea
                name="description"
                rows="3"
                value={product.description}
                onChange={handleChange}
                placeholder="Describe the ingredients and taste..."
                className="w-full bg-[var(--InputBgColor)] text-white border border-[var(--borderColor)] rounded-xl p-3 focus:ring-2 focus:ring-[var(--titleColor)] outline-none transition-all resize-none"
              />
              <ErrMsg msg={err.description?.[0]} />
            </div>

            {/* Category & Status */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-400">Category</label>
              <select
                name="cat_id"
                value={product.cat_id}
                onChange={handleChange}
                className="w-full bg-[var(--InputBgColor)] text-white border border-[var(--borderColor)] rounded-xl p-3 focus:ring-2 focus:ring-[var(--titleColor)] outline-none appearance-none"
              >
                <option value="">Select Category</option>
                <option value="1">Main dishes</option>
                <option value="2">Side dishes</option>
                <option value="3">Salads</option>
                <option value="4">Fast food</option>
                <option value="5">Desserts</option>
                <option value="6">Drinks</option>
                <option value="7">Pizzas</option>
              </select>
              <ErrMsg msg={err.cat_id?.[0]} />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-400">Initial Status</label>
              <select
                name="status"
                value={product.status}
                onChange={handleChange}
                className="w-full bg-[var(--InputBgColor)] text-white border border-[var(--borderColor)] rounded-xl p-3 focus:ring-2 focus:ring-[var(--titleColor)] outline-none appearance-none"
              >
                <option value="">Select status</option>
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
              </select>
              <ErrMsg msg={err.status?.[0]} />
            </div>

            {/* Image Upload Area */}
            <div className="md:col-span-2 space-y-3">
              <label className="text-sm font-semibold text-gray-400">Dish Image</label>
              <div className="flex flex-col md:flex-row items-center gap-4">
                <div className="relative w-full md:w-40 h-40 bg-white/5 border-2 border-dashed border-gray-700 rounded-2xl flex items-center justify-center overflow-hidden group hover:border-[var(--titleColor)] transition-colors cursor-pointer">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Upload className="text-gray-500 group-hover:text-[var(--titleColor)] transition-colors" size={32} />
                  )}
                  <input
                    type="file"
                    name="img"
                    onChange={handleChange}
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <p className="text-sm text-gray-400">Upload a high-quality JPG or PNG.</p>
                  <p className="text-xs text-gray-600 mt-1">Max size: 2MB</p>
                  <ErrMsg msg={err.img?.[0]} />
                </div>
              </div>
            </div>
          </div>
        </form>

        {/* FOOTER ACTION BUTTONS */}
        <div className="p-5 border-t border-[var(--borderColor)] flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3.5 rounded-xl font-bold text-gray-400 hover:bg-white/5 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-[2] py-3.5 rounded-xl bg-[var(--titleColor)] text-black font-black uppercase tracking-wider hover:scale-[1.02] active:scale-95 transition-all flex justify-center items-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <span className="w-5 h-5 border-3 border-black border-t-transparent rounded-full animate-spin"></span>
            ) : "Save Dish"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddProductForm;