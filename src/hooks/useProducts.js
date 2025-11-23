import { useState, useEffect } from "react";
import axios from "axios";

export function useProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:3000/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  const addProduct = async (product) => {
    await axios.post("http://localhost:3000/products", product);
    fetchProducts();
  };

  const updateProduct = async (id, updatedData) => {
    await axios.patch(`http://localhost:3000/products/${id}`, updatedData);
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:3000/products/${id}`);
    fetchProducts();
  };

  return { products, addProduct, updateProduct, deleteProduct };
}