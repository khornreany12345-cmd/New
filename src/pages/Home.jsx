import { Link } from "react-router-dom";
import { FiArrowRight, FiTrendingUp } from "react-icons/fi";
import news, { categories } from "../data/news";
import NewsCard from "../components/NewsCard";
import FeaturedNews from "../components/FeaturedNews";
import CategoryNav from "../components/CategoryNav";

function Home() {
  const featured = news.filter((item) => item.featured);
  // Sort by id descending as a stand-in for "most recently published".
  const latest = [...news].sort((a, b) => b.id - a.id).slice(0, 6);
  const popular = news.filter((item) => item.popular).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Featured section */}
      <section className="mb-12">
        <FeaturedNews articles={featured.length > 0 ? featured : news} />
      </section>

      {/* Category quick nav */}
      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-gray-900">
          Browse by Category
        </h2>
        <CategoryNav />
      </section>

      {/* Latest news */}
      <section className="mb-14">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-gray-900">
            Latest News
          </h2>
          <Link
            to="/news"
            className="flex items-center gap-1 text-sm font-semibold text-red-600 hover:gap-2"
          >
            View All <FiArrowRight />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Popular news */}
      <section className="mb-14">
        <div className="mb-6 flex items-center gap-2">
          <FiTrendingUp className="text-2xl text-red-600" />
          <h2 className="text-2xl font-extrabold text-gray-900">
            Popular Right Now
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Explore all categories */}
      <section className="rounded-2xl bg-gray-900 px-6 py-12 text-center sm:px-12">
        <h2 className="mb-3 text-2xl font-extrabold text-white">
          Explore Every Category
        </h2>
        <p className="mx-auto mb-6 max-w-xl text-sm text-gray-300">
          From breaking technology news to world affairs, dive into the
          topics that matter most to you.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <Link
              key={cat}
              to={`/category/${cat.toLowerCase()}`}
              className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-600"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
