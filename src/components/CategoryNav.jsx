import { Link, useParams } from "react-router-dom";
import { categories } from "../data/news";

// Renders the full list of categories as links. Each link points to the
// dynamic route /category/:category (e.g. /category/technology). Category.jsx
// then reads that param back out with useParams() to filter the news list.
function CategoryNav() {
  // Highlights the active category when this nav is rendered on a
  // /category/:category page itself.
  const { category: activeCategory } = useParams();

  return (
    <nav className="scrollbar-hide flex gap-2 overflow-x-auto border-b border-gray-200 pb-4">
      {categories.map((cat) => {
        const slug = cat.toLowerCase();
        const isActive = activeCategory === slug;
        return (
          <Link
            key={cat}
            to={`/category/${slug}`}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              isActive
                ? "bg-red-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600"
            }`}
          >
            {cat}
          </Link>
        );
      })}
    </nav>
  );
}

export default CategoryNav;
