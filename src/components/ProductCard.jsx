import React from "react";

function ProductCard({ product }) {
  if (!product) return null;

  return (
    <div className="product-card">
      {!product.inStock && <span className="badge sold-out">SOLD OUT</span>}
      <img src={product.image} alt={product.name} className="product-img" />

      <div className="product-info">
        <h3>{product.name}</h3>
        <p>
          {product.isNew ? (
            <span className="price new">
              ₹{product.price} <span className="star">⭐ NEW</span>
            </span>
          ) : (
            <span className="price">₹{product.price}</span>
          )}
        </p>
        <button
          className={`btn ${product.inStock ? "available" : "disabled"}`}
          disabled={!product.inStock}
        >
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
