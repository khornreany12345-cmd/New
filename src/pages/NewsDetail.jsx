import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FiArrowLeft, FiUser, FiCalendar, FiTag } from "react-icons/fi";
import news from "../data/news";
import NewsCard from "../components/NewsCard";
import Loading from "../components/Loading";

// ------------------------------------------------------------------
// THIS IS THE MAIN DYNAMIC ROUTE OF THE PROJECT: /news/:id
//
// React Router matches any URL like /news/1, /news/2, /news/17, etc. to
// this component, and makes the ":id" part of the URL available via the
// useParams() hook. We then use that id to look up the matching article
// in our local data array.
// ------------------------------------------------------------------
function NewsDetail() {
  const { id } = useParams(); // <-- grabs the dynamic segment from the URL
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  // Simulate a short loading state when navigating between articles,
  // similar to how a real app would show a spinner while fetching from
  // an API using this same id.
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 250);
    return () => clearTimeout(timer);
  }, [id]);

  // URL params are always strings, so we convert to a Number before
  // comparing against our numeric article ids.
  const article = news.find((item) => item.id === Number(id));

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Loading />
      </div>
    );
  }

  // Invalid / missing news ID — show a friendly "not found" message
  // instead of crashing, with a way back to safety.
  if (!article) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
        <h1 className="mb-3 text-3xl font-extrabold text-gray-900">
          Article Not Found
        </h1>
        <p className="mb-6 text-gray-500">
          We couldn't find a news article with the ID "{id}". It may have
          been removed, or the link might be incorrect.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:border-red-300 hover:text-red-600"
          >
            <FiArrowLeft /> Go Back
          </button>
          <Link
            to="/news"
            className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            Browse All News
          </Link>
        </div>
      </div>
    );
  }

  // Related news: other articles sharing the same category, excluding
  // the article currently being viewed. Limited to 4 items.
  const related = news
    .filter((item) => item.category === article.category && item.id !== article.id)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back button — useNavigate(-1) returns to whichever page linked here */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-red-600"
      >
        <FiArrowLeft /> Back
      </button>

      <Link
        to={`/category/${article.category.toLowerCase()}`}
        className="mb-4 inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-bold tracking-wide text-red-600 uppercase hover:bg-red-100"
      >
        <FiTag /> {article.category}
      </Link>

      <h1 className="mb-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
        {article.title}
      </h1>

      <div className="mb-6 flex flex-wrap items-center gap-5 text-sm text-gray-500">
        <span className="flex items-center gap-1.5">
          <FiUser className="text-red-600" /> {article.author}
        </span>
        <span className="flex items-center gap-1.5">
          <FiCalendar className="text-red-600" /> {article.date}
        </span>
      </div>

      <img
        src={article.image}
        alt={article.title}
        className="mb-8 h-64 w-full rounded-2xl object-cover shadow-md sm:h-96"
      />

      <p className="mb-6 text-lg leading-relaxed font-medium text-gray-700">
        {article.description}
      </p>

      <div className="space-y-4 text-base leading-relaxed whitespace-pre-line text-gray-700">
        {article.content}
      </div>

      {/* Related news — same category, current article excluded */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-gray-200 pt-10">
          <h2 className="mb-6 text-xl font-extrabold text-gray-900">
            Related News in {article.category}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <NewsCard key={item.id} article={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default NewsDetail;
