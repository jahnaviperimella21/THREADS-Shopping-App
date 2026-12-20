
import { useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";

function ProductCard({ product, onAddToBag }) {
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0]
  );

  const discount = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <span className="discount">{discount}% OFF</span>
        <button className="wishlist">
          <Heart size={19} />
        </button>
      </div>

      <div className="product-info">
        <p className="brand">{product.brand}</p>
        <h3>{product.name}</h3>

        <div className="price">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>
          <del>₹{product.mrp.toLocaleString("en-IN")}</del>
        </div>

        <select
          value={selectedSize}
          onChange={(e) => setSelectedSize(e.target.value)}
        >
          {product.sizes.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>

        <button
          className="add-button"
          onClick={() => onAddToBag(product, selectedSize)}
        >
          <ShoppingBag size={17} />
          Add to Bag
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
