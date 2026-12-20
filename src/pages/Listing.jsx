
import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Listing({ onAddToBag }) {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  let filteredProducts = products.filter((product) =>
    category === "All"
      ? true
      : product.category === category
  );

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "discount") {
    filteredProducts.sort(
      (a, b) =>
        (b.mrp - b.price) / b.mrp -
        (a.mrp - a.price) / a.mrp
    );
  }

  return (
    <main className="listing" id="products">
      <section className="hero">
        <div>
          <p className="eyebrow">
            THE NEW COLLECTION · 2026
          </p>

          <h1>
            Wear your<br />own story.
          </h1>

          <p>
            Discover pieces that make every day unforgettable.
          </p>

          <button
            onClick={() => {
              setCategory("All");
              setSort("default");
            }}
          >
            Explore Collection
          </button>
        </div>
      </section>

      <section className="catalogue">
        <div className="catalogue-heading">
          <div>
            <p className="eyebrow">CURATED FOR YOU</p>
            <h2>New Arrivals</h2>
            <p>
              {filteredProducts.length} products to discover
            </p>
          </div>

          <div className="filters">
            <SlidersHorizontal size={18} />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Shoes">Shoes</option>
              <option value="Clothing">Clothing</option>
              <option value="Accessories">Accessories</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Sort By</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="discount">Best Discount</option>
            </select>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>
        ) : (
          <div className="empty-products">
            <h3>No products found</h3>
            <p>Try selecting another category.</p>
            <button onClick={() => setCategory("All")}>
              View All Products
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Listing;
