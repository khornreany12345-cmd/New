import { Link } from "react-router-dom";
import {
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiYoutube,
} from "react-icons/fi";
import { categories } from "../data/news";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-gray-200 bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div>
          <Link to="/" className="mb-3 flex w-fit items-center gap-1">
            <span className="rounded bg-red-600 px-2 py-1 text-lg font-black tracking-tight text-white">
              NEWS
            </span>
            <span className="text-lg font-black tracking-tight text-white">
              HUB
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-gray-400">
            NEWS HUB delivers reliable, up-to-the-minute coverage across
            technology, business, sports, world affairs, and more.
          </p>
          <div className="mt-4 flex gap-3 text-lg">
            <a href="#" aria-label="Facebook" className="hover:text-red-500">
              <FiFacebook />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-red-500">
              <FiTwitter />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-red-500">
              <FiInstagram />
            </a>
            <a href="#" aria-label="YouTube" className="hover:text-red-500">
              <FiYoutube />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="mb-3 text-sm font-bold text-white uppercase">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-red-500">
                Home
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-red-500">
                All News
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="mb-3 text-sm font-bold text-white uppercase">
            Categories
          </h4>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 5).map((cat) => (
              <li key={cat}>
                <Link
                  to={`/category/${cat.toLowerCase()}`}
                  className="hover:text-red-500"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* About */}
        <div>
          <h4 className="mb-3 text-sm font-bold text-white uppercase">
            About This Project
          </h4>
          <p className="text-sm leading-relaxed text-gray-400">
            A student project built with React, React Router, and Tailwind
            CSS to demonstrate Dynamic Routing (<code>/news/:id</code> and{" "}
            <code>/category/:category</code>).
          </p>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        © {year} NEWS HUB. Built for educational purposes only.
      </div>
    </footer>
  );
}

export default Footer;
