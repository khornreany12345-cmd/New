import { Link } from "react-router-dom";
import { FiHome, FiAlertTriangle } from "react-icons/fi";

// Catch-all page rendered for any URL that doesn't match a defined route.
// Wired up in App.jsx as <Route path="*" element={<NotFound />} />.
function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <FiAlertTriangle className="mb-6 text-6xl text-red-600" />
      <h1 className="mb-3 text-6xl font-black text-gray-900">404</h1>
      <h2 className="mb-3 text-2xl font-bold text-gray-800">
        Page Not Found
      </h2>
      <p className="mb-8 text-gray-500">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link
        to="/"
        className="flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700"
      >
        <FiHome /> Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
