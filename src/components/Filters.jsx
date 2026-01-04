import { useEffect, useState } from "react";

export default function Filters({
  searchQuery,
  setSearchQuery,
  category,
  setCategory,
  categories,
  sortBy,
  setSortBy,
  clearFilters,
}) {
  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localSearch);
    }, 300);

    return () => clearTimeout(timer);
  }, [localSearch, setSearchQuery]);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  return (
    <section className="filters-section">
      <h3>Filters & Search</h3>

      <div className="filter-group">
        <label>Search products</label>
        <input
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          placeholder="Search by name..."
        />
      </div>

      <div className="filter-group">
        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Sort by price</label>
        <div className="sort-buttons">
          <button
            className={sortBy === "low-high" ? "active" : ""}
            onClick={() => setSortBy("low-high")}
          >
            Low → High
          </button>
          <button
            className={sortBy === "high-low" ? "active" : ""}
            onClick={() => setSortBy("high-low")}
          >
            High → Low
          </button>
        </div>
      </div>

      <button className="clear-button" onClick={clearFilters}>
        Clear filters
      </button>
    </section>
  );
}
