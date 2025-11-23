import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="product-card" style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>Origin: {product.origin}</p>
      <p>Price: ${product.price.toFixed(2)}</p>
      <Link to={`/products/${product.id}`}>View / Edit</Link>
    </div>
  );
}