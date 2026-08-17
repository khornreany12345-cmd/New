import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import news, { categories } from "../data/news";
import NewsCard from "../components/NewsCard";
import CategoryNav from "../components/CategoryNav";
import Loading from "../components/Loading";

// ------------------------------------------------------------------
// SECOND DYNAMIC ROUTE OF THE PROJECT: /category/:category
//
// Example: /category/technology, /category/sports, /category/world
// useParams() gives us the ":category" segment as a lowercase slug
// (because that's how we build the links, e.g. /category/technology).
// We filter the full news array down to articles whose category
// matches, comparing case-insensitively.
// ------------------------------------------------------------------
function Category() {
  const { category } = useParams(); // <-- e.g. "technology"
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 250);
    return () => clearTimeout(timer);
  }, [category]);

  // Find the "properly cased" category name (e.g. "Technology") that
  // matches the lowercase URL slug, so we can display a nice heading
  // and confirm the category actually exists.
  const matchedCategory = categories.find(
    (cat) => cat.toLowerCase() === category?.toLowerCase()
  );

  const articles = matchedCategory
    ? news.filter((item) => item.category.toLowerCase() === category.toLowerCase())
    : [];

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Loading />
      </div>
    );
  }

  // Invalid category in the URL (e.g. /category/foo) — friendly message
  // instead of an empty, confusing page.
  if (!matchedCategory) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <h1 className="mb-3 text-3xl font-extrabold text-gray-900">
          Category Not Found
        </h1>
        <p className="mb-6 text-gray-500">
          "{category}" isn't a category we recognize. Try one of the
          categories below instead.
        </p>
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <Link
              key={cat}
              to={`/category/${cat.toLowerCase()}`}
              className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-red-50 hover:text-red-600"
            >
              {cat}
            </Link>
          ))}
        </div>
        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-semibold text-red-600 hover:gap-3"
        >
          <FiArrowLeft /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-extrabold text-gray-900">
          {matchedCategory} News
        </h1>
        <p className="text-sm text-gray-500">
          {articles.length} article{articles.length !== 1 && "s"} in this
          category.
        </p>
      </div>

      <div className="mb-8">
        <CategoryNav />
      </div>

      {articles.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 py-20 text-center">
          <p className="text-lg font-semibold text-gray-700">
            No news found.
          </p>
          <p className="mt-1 text-sm text-gray-500">
            There are no articles in {matchedCategory} yet. Check back soon.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Category;
