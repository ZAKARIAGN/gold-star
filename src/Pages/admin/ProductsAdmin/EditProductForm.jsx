import React, { useContext, useEffect, useState } from "react";
import { Context } from "../../../Context/ContextProvider";
import { UpdateProduct } from "../../../Services/ProductService";
import Input from "../../../Components/Input";
import ErrMsg from "../../../Components/ErrMsg";
import { X, Upload, Edit3 } from "lucide-react";

const EditProductForm = ({ product, onClose }) => {
  const [productEdit, setProductEdit] = useState(product);
  const { setRefresh } = useContext(Context);
  const [err, setErr] = useState({});
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    setProductEdit(product);
    if (product?.img) {
      // Logic to handle both base64 previews and server paths
      if (product.img.startsWith("data:") || product.img.startsWith("http")) {
        setImagePreview(product.img);
      } else {
        setImagePreview(`http://localhost:8000/${product.img}`);
      }
    }
  }, [product]);

  const handdleChange = (e) => {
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
          setProductEdit({ ...productEdit, img: reader.result });
          setImagePreview(reader.result);
          const newErr = { ...err };
          delete newErr.img;
          setErr(newErr);
        };
        reader.readAsDataURL(file);
      }
    } else {
      setProductEdit({ ...productEdit, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      setErr({});
      await UpdateProduct(productEdit, setErr, onClose);
      setRefresh((prev) => !prev);
    } catch (error) {
      console.error(error);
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
            <div className="bg-blue-500/10 p-2 rounded-lg text-blue-400">
              <Edit3 size={20} />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
              Edit Dish: <span className="text-[var(--titleColor)]">{product?.name}</span>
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
                value={productEdit.name}
                onChange={handdleChange}
                LabelName="Dish Name"
              />
              <ErrMsg msg={err.name?.[0]} />
            </div>

            {/* Price */}
            <div className="space-y-1.5">
              <Input
                type="number"
                name="price"
                value={productEdit.price}
                onChange={handdleChange}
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
                value={productEdit.description}
                onChange={handdleChange}
                className="w-full bg-[var(--InputBgColor)] text-white border border-[var(--borderColor)] rounded-xl p-3 focus:ring-2 focus:ring-[var(--titleColor)] outline-none transition-all resize-none"
              />
              <ErrMsg msg={err.description?.[0]} />
            </div>

            {/* Category & Status */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-400">Category</label>
              <select
                name="cat_id"
                value={productEdit.cat_id}
                onChange={handdleChange}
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
              <label className="text-sm font-semibold text-gray-400">Status</label>
              <select
                name="status"
                value={productEdit.status}
                onChange={handdleChange}
                className="w-full bg-[var(--InputBgColor)] text-white border border-[var(--borderColor)] rounded-xl p-3 focus:ring-2 focus:ring-[var(--titleColor)] outline-none appearance-none"
              >
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
              </select>
              <ErrMsg msg={err.status?.[0]} />
            </div>

            {/* Image Section */}
            <div className="md:col-span-2 space-y-3">
              <label className="text-sm font-semibold text-gray-400">Update Image</label>
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative w-full md:w-48 h-32 bg-white/5 border-2 border-dashed border-gray-700 rounded-2xl flex items-center justify-center overflow-hidden group hover:border-[var(--titleColor)] transition-colors cursor-pointer">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Upload className="text-gray-500" size={24} />
                  )}
                  <input
                    type="file"
                    name="img"
                    onChange={handdleChange}
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <p className="text-xs text-white font-bold">Change Image</p>
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <p className="text-sm text-gray-400">Click the box to upload a new dish photo.</p>
                  <p className="text-xs text-gray-600 mt-1 italic">Existing image will be kept if no new file is chosen.</p>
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
            ) : "Update Dish"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProductForm;