import { useEffect, useState, useMemo, useCallback } from "react";
import Cart from "../components/Cart";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";

export default function EcommercePage() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [initialStock, setInitialStock] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=20");
        const data = await res.json();

        setProducts(data.products || []);

        const stockMap = {};
        data.products.forEach((p) => {
          stockMap[p.id] = p.stock;
        });
        setInitialStock(stockMap);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (searchQuery) {
      list = list.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }

    if (sortBy === "low-high") list.sort((a, b) => a.price - b.price);
    if (sortBy === "high-low") list.sort((a, b) => b.price - a.price);

    return list;
  }, [products, searchQuery, category, sortBy]);

  const categories = useMemo(
    () => ["all", ...new Set(products.map((p) => p.category))],
    [products]
  );

  const addToCart = useCallback((product) => {
    if (product.stock === 0) return;

    setProducts((prev) =>
      prev.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock - 1 } : p
      )
    );

    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);

      if (existing) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity: 1,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback(
    (id, delta) => {
      const product = products.find((p) => p.id === id);
      if (!product) return;
      if (delta === 1 && product.stock === 0) return;

      setCart((prev) => {
        const item = prev.find((i) => i.id === id);
        if (!item) return prev;

        const nextQty = item.quantity + delta;
        if (nextQty === 0) {
          return prev.filter((i) => i.id !== id);
        }

        return prev.map((i) =>
          i.id === id ? { ...i, quantity: nextQty } : i
        );
      });

      setProducts((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, stock: p.stock - delta } : p
        )
      );
    },
    [products]
  );

  const removeFromCart = useCallback(
    (id) => {
      setCart((prev) => prev.filter((i) => i.id !== id));

      setProducts((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, stock: initialStock[id] } : p
        )
      );
    },
    [initialStock]
  );

  if (loading) return <div className="loading-state">Loading...</div>;

  return (
    <main className="ecommerce-container">
      <h1>Mini E-Commerce</h1>

      <div className="layout-grid">
        <aside className="sidebar">
          <Filters
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            category={category}
            setCategory={setCategory}
            categories={categories}
            sortBy={sortBy}
            setSortBy={setSortBy}
            clearFilters={() => {
              setSearchQuery("");
              setCategory("all");
              setSortBy("");
            }}
          />

          <Cart
            items={cart}
            onRemove={removeFromCart}
            onUpdateQuantity={updateQuantity}
          />
        </aside>

        <section className="product-section">
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
