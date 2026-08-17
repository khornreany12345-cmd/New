import { Link } from "react-router-dom";
import { FiArrowRight, FiUser, FiCalendar } from "react-icons/fi";

// NewsCard renders a single article preview. The "Read More" link is the
// core piece of Dynamic Routing in this project: it points to
// `/news/${article.id}`, and NewsDetail.jsx reads that id back out with
// useParams() to look up the full article.
function NewsCard({ article }) {
  const { id, title, category, author, date, image, description } = article;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/news/${id}`} className="block overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link
          to={`/category/${category.toLowerCase()}`}
          className="mb-2 inline-block w-fit rounded-full bg-red-50 px-3 py-1 text-xs font-bold tracking-wide text-red-600 uppercase hover:bg-red-100"
        >
          {category}
        </Link>

        <Link to={`/news/${id}`}>
          <h3 className="mb-2 line-clamp-2 text-lg font-bold text-gray-900 transition-colors group-hover:text-red-600">
            {title}
          </h3>
        </Link>

        <p className="line-clamp-2 mb-4 flex-1 text-sm text-gray-600">
          {description}
        </p>

        <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <FiUser className="text-red-600" /> {author}
          </span>
          <span className="flex items-center gap-1">
            <FiCalendar className="text-red-600" /> {date}
          </span>
        </div>

        <Link
          to={`/news/${id}`}
          className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-red-600 transition-all hover:gap-2 hover:text-red-700"
        >
          Read More <FiArrowRight />
        </Link>
      </div>
    </article>
  );
}

export default NewsCard;
