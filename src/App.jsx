import React from "react";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 2999,
      inStock: true,
      isNew: true,
      image:
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2064",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 4999,
      inStock: false,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1472",
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      price: 1999,
      inStock: true,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1582978571763-2d039e56f0c3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Ymx1ZXRvb3RoJTIwc3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=700",
    },
    {
      id: 4,
      name: "Gaming Mouse",
      price: 1499,
      inStock: true,
      isNew: true,
      image:
        "https://plus.unsplash.com/premium_photo-1671611822374-4719df5c89bb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    },
    {
      id: 5,
      name: "Laptop Stand",
      price: 899,
      inStock: false,
      isNew: false,
      image:
        "https://images.unsplash.com/flagged/photo-1576697011479-349e2a52bdf6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bGFwdG9wJTIwc3RhbmR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=700",
    },
  ];

  return (
    <div className="app">
      <h1>🛍️ Product Listing</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;
