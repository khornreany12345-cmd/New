import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import News from "./pages/News";
import NewsDetail from "./pages/NewsDetail";
import Category from "./pages/Category";
import NotFound from "./pages/NotFound";

// App.jsx wires up every route in the project.
//
// Two of these are DYNAMIC ROUTES — they contain a ":param" segment that
// can match many different URLs:
//   /news/:id          -> NewsDetail.jsx reads `id` with useParams()
//   /category/:category -> Category.jsx reads `category` with useParams()
//
// The final "*" route is a catch-all: any URL that doesn't match one of
// the routes above falls through to the NotFound (404) page.
function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-gray-50">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/category/:category" element={<Category />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
