import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MOCK_SALONS } from "./MockSalons";
import NoDataFound from "../../utility/NoDataFound";
import { createSlug } from "../../utility/CreateSlug";

export default function Salons() {
  const [wishlist, setWishlist] = useState([]);
  const [visibleCount, setVisibleCount] = useState(10);
  const [search, setSearch] = useState("");

  const [view, setView] = useState("grid3"); // grid2 | grid3

  const [filters, setFilters] = useState({
    rating: "",
    price: 5000,
    distance: 50,
    service: "",
    gender: "",
    openNow: false,
  });

  /* ================= FILTER LOGIC ================= */
  const filteredSalons = useMemo(() => {
    return MOCK_SALONS.filter((s) => {
      if (filters.rating && s.rating < filters.rating) return false;
      if (s.price > filters.price) return false;

      const km = parseFloat(s.distance);
      if (km > filters.distance) return false;

      // ✅ SERVICE FILTER (NEW STRUCTURE)
      if (
        filters.service &&
        !s.services.some((cat) =>
          cat.category.toLowerCase().includes(filters.service.toLowerCase())
        )
      )
        return false;

      if (filters.openNow && !s.openNow) return false;

      // ✅ SEARCH FILTER (NAME + SERVICE CATEGORY)
      if (
        search &&
        !(
          s.name.toLowerCase().includes(search.toLowerCase()) ||
          s.services.some((cat) =>
            cat.category.toLowerCase().includes(search.toLowerCase())
          )
        )
      )
        return false;

      return true;
    });
  }, [filters, search]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const loadMore = () => setVisibleCount((p) => p + 10);

  return (
    <section className="min-h-screen bg-[#0E0E10] px-4 py-28">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* ================= FILTERS ================= */}
        <aside
          data-aos="fade-right"
          className="
    bg-[#141417]/80
    border border-[#8B5CF6]/30
    rounded-2xl
    p-5
    space-y-4

    lg:sticky
    lg:top-28
    lg:max-h-[calc(100vh-140px)]
    lg:overflow-y-auto
  "
        >
          <h3 className="text-white font-semibold">Filters</h3>

          {/* Rating */}
          <select
            className="auth-input"
            onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
          >
            <option value="">Rating</option>
            <option value="4">4.0+</option>
            <option value="4.5">4.5+</option>
          </select>

          {/* Distance */}
          <div>
            <label className="text-xs text-[#B5B5C0]">
              Distance: {filters.distance} km
            </label>
            <input
              type="range"
              min="1"
              max="50"
              value={filters.distance}
              onChange={(e) =>
                setFilters({ ...filters, distance: e.target.value })
              }
              className="w-full accent-[#8B5CF6]"
            />
          </div>

          {/* Price */}
          <div>
            <label className="text-xs text-[#B5B5C0]">
              Max Price: ₹{filters.price}
            </label>
            <input
              type="range"
              min="100"
              max="5000"
              value={filters.price}
              onChange={(e) =>
                setFilters({ ...filters, price: e.target.value })
              }
              className="w-full accent-[#8B5CF6]"
            />
          </div>

          {/* Service */}
          <select
            className="auth-input"
            onChange={(e) =>
              setFilters({ ...filters, service: e.target.value })
            }
          >
            <option value="">Service Type</option>
            <option>Haircut</option>
            <option>Beard</option>
            <option>Facial</option>
            <option>Spa</option>
            <option>Massage</option>
          </select>

          {/* Gender */}
          <select
            className="auth-input"
            onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
          >
            <option value="">Gender</option>
            <option value="Unisex">Unisex</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
          </select>

          {/* Open Now */}
          <label className="flex items-center gap-2 text-sm text-[#B5B5C0]">
            <input
              type="checkbox"
              onChange={(e) =>
                setFilters({ ...filters, openNow: e.target.checked })
              }
            />
            Open Now
          </label>
        </aside>

        {/* ================= SALON LIST ================= */}
        <main className="lg:col-span-3">
          {/* VIEW SWITCH */}
          {/* VIEW SWITCH + SEARCH */}
          <div
            data-aos="fade-down"
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4"
          >
            {/* 🔍 SEARCH */}
            <div className="relative w-full sm:max-w-xs">
              <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-[#8A8A95]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search salons or services..."
                className="
        w-full pl-10 pr-4 py-2 rounded-xl
        bg-[#141417] text-white text-sm
        border border-[#8B5CF6]/30
        placeholder-[#8A8A95]
        focus:outline-none focus:border-[#EC4899]
      "
              />
            </div>

            {/* 🟦 GRID TOGGLE */}
            <div className="flex gap-2">
              <button
                onClick={() => setView("grid2")}
                className={`py-2 px-3 rounded-lg ${
                  view === "grid2"
                    ? "bg-[#8B5CF6] text-white"
                    : "bg-[#141417] text-[#B5B5C0]"
                }`}
              >
                <i className="ri-layout-grid-line text-lg"></i>
              </button>

              <button
                onClick={() => setView("grid3")}
                className={`py-2 px-3 rounded-lg ${
                  view === "grid3"
                    ? "bg-[#8B5CF6] text-white"
                    : "bg-[#141417] text-[#B5B5C0]"
                }`}
              >
                <i className="ri-grid-line text-lg"></i>
              </button>
            </div>
          </div>
          {filteredSalons.length === 0 ? (
            <NoDataFound
              animation="fade-up"
              title="No salons match your search"
              description="We couldn’t find any salon with the selected filters. Try removing some filters or search with a different service."
            />
          ) : (
            <div
              className={`grid gap-6 ${
                view === "grid2"
                  ? "grid-cols-1 sm:grid-cols-2"
                  : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
              }`}
            >
              {filteredSalons.slice(0, visibleCount).map((salon, index) => (
                <div
                  key={salon.id}
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
                  className="bg-[#141417]/80 border border-[#8B5CF6]/30 rounded-2xl overflow-hidden"
                >
                  <div className="relative">
                    <img
                      src={salon.image}
                      alt={salon.name}
                      className="w-full h-44 object-cover"
                    />
                    <button
                      onClick={() => toggleWishlist(salon.id)}
                      className="
  absolute top-3 right-3
  p-2 text-xl
  rounded-lg
  text-white
  bg-white/10
  backdrop-blur-md
  border border-white/30
  hover:bg-white/20
  transition
"
                    >
                      {wishlist.includes(salon.id) ? "❤️" : "🤍"}
                    </button>
                  </div>

                  <div className="p-4 space-y-2">
                    <h3 className="text-white font-semibold">{salon.name}</h3>

                    <div className="flex justify-between text-xs text-[#B5B5C0]">
                      <span>⭐ {salon.rating}</span>
                      <span>{salon.distance}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {salon.services.slice(0, 3).map((cat, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 rounded-md bg-[#8B5CF6]/20"
                        >
                          {cat.category}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center mt-3">
                      <span className="text-sm text-[#EC4899]">
                        Starting ₹{salon.price}
                      </span>
                      <Link
                        to={`/salon/${createSlug(salon.name)}`}
                        className="text-xs px-4 py-2 rounded-lg bg-gradient-to-r from-[#6D3AFF] to-[#EC4899] text-white"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* LOAD MORE */}
          {visibleCount < filteredSalons.length && (
            <div className="text-center mt-10" data-aos="zoom-in">
              <button onClick={loadMore} className="auth-btn !w-auto px-8">
                Load More
              </button>
            </div>
          )}
        </main>
      </div>
    </section>
  );
}
