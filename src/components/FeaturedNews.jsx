import { Link } from "react-router-dom";
import { FiUser, FiCalendar, FiArrowRight } from "react-icons/fi";

// Hero section for the Home page. Shows one large "lead" story plus a
// stacked list of secondary stories. All navigation still goes through
// <Link to={`/news/${id}`}> so it plugs into the same dynamic route as
// every other article link in the app.
function FeaturedNews({ articles }) {
  if (!articles || articles.length === 0) return null;

  const [lead, ...rest] = articles;
  const secondary = rest.slice(0, 3);

  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Lead story */}
      <Link
        to={`/news/${lead.id}`}
        className="group relative col-span-1 block h-80 overflow-hidden rounded-2xl shadow-md sm:h-96 lg:col-span-2 lg:h-full"
      >
        <img
          src={lead.image}
          alt={lead.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <span className="mb-3 inline-block rounded-full bg-red-600 px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">
            {lead.category}
          </span>
          <h2 className="mb-3 text-2xl font-extrabold text-white sm:text-3xl">
            {lead.title}
          </h2>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-200">
            <span className="flex items-center gap-1">
              <FiUser /> {lead.author}
            </span>
            <span className="flex items-center gap-1">
              <FiCalendar /> {lead.date}
            </span>
          </div>
        </div>
      </Link>

      {/* Secondary stories */}
      <div className="flex flex-col gap-4">
        {secondary.map((item) => (
          <Link
            key={item.id}
            to={`/news/${item.id}`}
            className="group flex gap-4 rounded-xl bg-white p-3 shadow-sm ring-1 ring-gray-100 transition-shadow hover:shadow-md"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-20 w-24 shrink-0 rounded-lg object-cover"
            />
            <div className="flex flex-col justify-center">
              <span className="mb-1 text-xs font-bold text-red-600 uppercase">
                {item.category}
              </span>
              <h4 className="line-clamp-2 text-sm font-semibold text-gray-900 group-hover:text-red-600">
                {item.title}
              </h4>
            </div>
          </Link>
        ))}
        <Link
          to="/news"
          className="mt-auto flex items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 py-3 text-sm font-semibold text-gray-600 hover:border-red-300 hover:text-red-600"
        >
          View All News <FiArrowRight />
        </Link>
      </div>
    </section>
  );
}

export default FeaturedNews;
