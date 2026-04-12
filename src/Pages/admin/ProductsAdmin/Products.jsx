import React, { useState } from "react";
import ProductsTable from "./ProductsTable";
import AddProductForm from "./AddProductForm";
import EditProductForm from "./EditProductForm";
import HeaderProducts from "./HeaderProducts";

const Products = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="min-h-screen bg-[#050505] p-6 md:p-12 relative font-['Plus_Jakarta_Sans',sans-serif] overflow-x-hidden">
      
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
      

      <div className="max-w-[1600px] mx-auto space-y-10">
        
        <HeaderProducts onAddClick={() => setShowAddForm(true)} />

        <div className="relative group">
          <div className="absolute -inset-[1px] bg-gradient-to-b from-white/10 to-transparent rounded-[3rem] -z-10 transition-opacity duration-500 group-hover:opacity-100 opacity-50" />
          
          <div className="bg-[#0A0A0A]/80 backdrop-blur-xl border border-white/5 rounded-[3rem] shadow-2xl overflow-hidden">
            <ProductsTable
              onEdit={(product) => {
                setSelectedProduct(product);
                setShowEditForm(true);
              }}
            />
          </div>
        </div>
      </div>

      {showAddForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
           <div className="w-full flex justify-center transform animate-in zoom-in-95 duration-300">
              <AddProductForm onClose={() => setShowAddForm(false)} />
           </div>
        </div>
      )}
      {showEditForm && selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="w-full flex justify-center transform animate-in zoom-in-95 duration-300">
            <EditProductForm
              product={selectedProduct}
              onClose={() => setShowEditForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;