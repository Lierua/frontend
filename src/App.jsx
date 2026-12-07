import { useEffect, useState } from "react";
import ProductList from "./components/ProductList";

const API_URL = "http://localhost:3000/produkter";

const COLUMNS = [
  { key: "produkt_id", label: "ID" },
  { key: "ean", label: "EAN" },
  { key: "navn", label: "Name" },
  { key: "pris", label: "Price" },
  { key: "kategori", label: "Category" },
];

// Read initial search from URL
function getInitialSearch() {
  const params = new URLSearchParams(window.location.search);
  return params.get("search") || "";
}

// Handle API response
function parseResponse(data) {
  return {
    products: Array.isArray(data) ? data : (data.items ?? []),
  };
}

export default function App() {
  const initialSearch = getInitialSearch();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // What the user types
  const [searchInput, setSearchInput] = useState(initialSearch);

  // What gets sent to the API
  const [search, setSearch] = useState(initialSearch);

  // Submit search
  function handleSearch(event) {
    event.preventDefault();

    const value = searchInput.trim();

    setSearch(value);

    const params = new URLSearchParams();

    if (value) {
      params.set("search", value);
    }

    const newURL = params.toString()
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname;

    window.history.replaceState({}, "", newURL);
  }

  // Clear search
  function clearSearch() {
    setSearchInput("");
    setSearch("");

    window.history.replaceState({}, "", window.location.pathname);
  }

  // Fetch products whenever submitted search changes
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();

        if (search) {
          params.set("search", search);
        }

        const fetchURL = params.toString()
          ? `${API_URL}?${params.toString()}`
          : API_URL;

        const response = await fetch(fetchURL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }

        const data = await response.json();

        setProducts(parseResponse(data).products);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();
  }, [search]);

  return (
    <div>
      <h1>Products</h1>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />

        <button type="submit">Search</button>

        <button type="button" onClick={clearSearch}>
          Clear
        </button>
      </form>

      {loading && <p>Loading products...</p>}

      {error && <p>Could not load products: {error}</p>}

      {!loading && !error && (
        <ProductList products={products} columns={COLUMNS} />
      )}
    </div>
  );
}
