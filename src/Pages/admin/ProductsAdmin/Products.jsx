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
    <div className="min-h-screen p-6 md:p-10 relative">
      {/* Hero Section */}
      <HeaderProducts onAddClick={() => setShowAddForm(true)} />

      {/* Products Table */}
      <ProductsTable
        onEdit={(product) => {
          setSelectedProduct(product);
          setShowEditForm(true);
        }}
      />

      {/* Add Product Form */}
      {showAddForm && <AddProductForm onClose={() => setShowAddForm(false)} />}
      {showEditForm && selectedProduct && (
        <EditProductForm
          product={selectedProduct}
          onClose={() => {
            setShowEditForm(false);
          }}
        />
      )}
    </div>
  );
};

export default Products;
