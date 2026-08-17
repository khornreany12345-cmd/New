import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import news from "../data/news";
import NewsCard from "../components/NewsCard";
import CategoryNav from "../components/CategoryNav";
import Loading from "../components/Loading";

// /news — shows every article in a responsive grid, and doubles as the
// search results page. The search term lives in the URL as ?search=...
// (set by the Navbar's search form) so results are shareable/bookmarkable,
// and read here with useSearchParams().
function News() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") || "";
  const [inputValue, setInputValue] = useState(searchTerm);
  const [loading, setLoading] = useState(true);

  // Simulate a brief loading state, similar to what you'd see while
  // waiting on a real API request.
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    setInputValue(searchTerm);
  }, [searchTerm]);

  const results = useMemo(() => {
    if (!searchTerm.trim()) return news;
    const term = searchTerm.trim().toLowerCase();
    // Search matches title, category, or description — per project spec.
    return news.filter(
      (item) =>
        item.title.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      setSearchParams({ search: trimmed });
    } else {
      setSearchParams({});
    }
  };

  const clearSearch = () => {
    setInputValue("");
    setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-extrabold text-gray-900">
          All News
        </h1>
        <p className="text-sm text-gray-500">
          Browse every article, or search by title, category, or keyword.
        </p>
      </div>

      <form
        onSubmit={handleSearchSubmit}
        className="mb-6 flex max-w-lg items-center gap-2 rounded-full bg-gray-100 px-4 py-2"
      >
        <FiSearch className="shrink-0 text-gray-400" />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search by title, category, or keyword..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            className="shrink-0 text-gray-400 hover:text-red-600"
          >
            <FiX />
          </button>
        )}
      </form>

      <div className="mb-8">
        <CategoryNav />
      </div>

      {searchTerm && (
        <p className="mb-4 text-sm text-gray-600">
          Showing <span className="font-semibold">{results.length}</span>{" "}
          result{results.length !== 1 && "s"} for{" "}
          <span className="font-semibold">"{searchTerm}"</span>
        </p>
      )}

      {loading ? (
        <Loading />
      ) : results.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 py-20 text-center">
          <p className="text-lg font-semibold text-gray-700">
            No news found.
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Try a different search term or browse by category instead.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}

export default News;
