import React from "react";

export default function SearchBar({ query, setQuery }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "5px", width: "250px" }}
      />
    </div>
  );
}