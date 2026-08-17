import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiSearch, FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { categories } from "../data/news";

// Site header. Contains the logo, primary nav links, a categories dropdown,
// a search box, and a mobile menu. All internal navigation uses React
// Router's <Link>/useNavigate instead of plain <a href> tags.
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Submitting the search box takes the user to /news with a ?search=
  // query string. The News page (News.jsx) reads that value with
  // useSearchParams() and filters the article list by it.
  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/news?search=${encodeURIComponent(trimmed)}` : "/news");
    setMobileOpen(false);
  };

  const navLinkClasses =
    "text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors";

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-1">
          <span className="rounded bg-red-600 px-2 py-1 text-lg font-black tracking-tight text-white">
            NEWS
          </span>
          <span className="text-lg font-black tracking-tight text-gray-900">
            HUB
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/" className={navLinkClasses}>
            Home
          </Link>
          <Link to="/news" className={navLinkClasses}>
            News
          </Link>

          {/* Categories dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCategoryOpen(true)}
            onMouseLeave={() => setCategoryOpen(false)}
          >
            <button className={`flex items-center gap-1 ${navLinkClasses}`}>
              Categories <FiChevronDown className="text-xs" />
            </button>
            {categoryOpen && (
              <div className="absolute top-full left-1/2 mt-2 w-48 -translate-x-1/2 rounded-xl bg-white p-2 shadow-lg ring-1 ring-gray-100">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/category/${cat.toLowerCase()}`}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-red-50 hover:text-red-600"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Search (desktop) */}
        <form
          onSubmit={handleSearch}
          className="hidden max-w-xs flex-1 items-center rounded-full bg-gray-100 px-4 py-2 md:flex"
        >
          <FiSearch className="mr-2 shrink-0 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </form>

        {/* Mobile menu toggle */}
        <button
          className="text-2xl text-gray-700 md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-4 flex items-center rounded-full bg-gray-100 px-4 py-2"
          >
            <FiSearch className="mr-2 shrink-0 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search news..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
          </form>

          <nav className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600"
            >
              Home
            </Link>
            <Link
              to="/news"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600"
            >
              News
            </Link>

            <p className="mt-3 mb-1 px-3 text-xs font-bold text-gray-400 uppercase">
              Categories
            </p>
            {categories.map((cat) => (
              <Link
                key={cat}
                to={`/category/${cat.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-red-50 hover:text-red-600"
              >
                {cat}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
