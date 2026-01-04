import React from "react";

const ProductCard = React.memo(({ product, onAdd }) => {
  const isOutOfStock = product.stock === 0;

  return (
    <div className="product-card">
      <div className="image-container">
        <img src={product.thumbnail} alt={product.title} />
      </div>

      <div className="product-info">
        <span className="category-tag">{product.category}</span>
        <h3>{product.title}</h3>
        <p className="price">${product.price.toFixed(2)}</p>

        <div className="product-meta">
          <span className={isOutOfStock ? "out-of-stock" : "in-stock"}>
            {isOutOfStock ? "Out of stock" : `In stock (${product.stock})`}
          </span>

          <button
            className="add-button"
            disabled={isOutOfStock}
            onClick={() => onAdd(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
});

export default ProductCard;
