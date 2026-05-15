import { useState, useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";
import Logo from "../assets/img/logo.png";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { getLoggedInUser, logout } from "../utility/Auth";

const Header = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const updateUser = () => {
      setUser(getLoggedInUser());
    };

    updateUser(); // initial load

    // 🔥 listen for auth changes
    window.addEventListener("authChanged", updateUser);

    return () => {
      window.removeEventListener("authChanged", updateUser);
    };
  }, []);

  // 🔹 Init AOS
  //   useEffect(() => {
  //     AOS.init({
  //       duration: 700,
  //       easing: "ease-out-cubic",
  //       once: true,
  //     });
  //   }, []);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const timer = setTimeout(() => {
      fetchSalons(query);
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  const fetchSalons = async (searchText) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://api.cutivo.in/salons/search?q=${searchText}`
      );
      const data = await res.json();
      setResults(data.salons || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Header Bar */}
      <div
        className="backdrop-blur-xl bg-[#0E0E10]/80 border-b border-[#8B5CF6]/20 py-2"
        data-aos="fade-down"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <div
              className="flex items-center gap-2"
              data-aos="fade-right"
              data-aos-delay="100"
            >
              <Link to="/">
                <img
                  src={Logo}
                  alt="Cutivo"
                  className="max-h-16 max-w-[200px] hover:scale-105 transition duration-300"
                />
              </Link>
            </div>

            {/* 🔍 SEARCH BAR (Desktop) */}
            <div
              className="relative hidden md:block w-full max-w-md"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search salons, area, service..."
                className="
                  w-full px-4 py-2 rounded-xl
                  bg-[#141417] text-[#F5F5F7]
                  border border-[#8B5CF6]/30
                  placeholder-[#8A8A95]
                  focus:outline-none
                  focus:border-[#EC4899]
                  focus:ring-2 focus:ring-[#8B5CF6]/30
                  transition
                "
              />

              {/* Results Dropdown */}
              {query && (
                <div
                  className="absolute top-12 left-0 w-full bg-[#0E0E10] border border-[#8B5CF6]/20 rounded-xl overflow-hidden shadow-xl"
                  data-aos="fade-up"
                >
                  {loading && (
                    <div className="px-4 py-3 text-sm text-[#B5B5C0]">
                      Searching...
                    </div>
                  )}

                  {!loading && results.length === 0 && (
                    <div className="px-4 py-3 text-sm text-[#B5B5C0]">
                      No salons found
                    </div>
                  )}

                  {results.map((salon, index) => (
                    <Link
                      key={salon.id}
                      to={`/salon/${salon.slug}`}
                      className="block px-4 py-3 text-sm text-[#F5F5F7] hover:bg-[#8B5CF6]/15 transition"
                      data-aos="fade-up"
                      data-aos-delay={index * 80}
                    >
                      <div className="font-medium">{salon.name}</div>
                      <div className="text-xs text-[#B5B5C0]">
                        {salon.area}, {salon.city}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Desktop Menu */}
            <nav
              className="hidden md:flex items-center gap-6 text-sm"
              data-aos="fade-left"
              data-aos-delay="300"
            >
              <Link
                className="text-[#B5B5C0] hover:text-[#EC4899] transition"
                to="/feature"
              >
                Feature
              </Link>
              <Link
                className="text-[#B5B5C0] hover:text-[#EC4899] transition"
                to="/salon"
              >
                Salon
              </Link>
              <Link
                className="text-[#B5B5C0] hover:text-[#EC4899] transition"
                to="#pricing"
              >
                Pricing
              </Link>
              {user ? (
                <div className="relative group">
                  <button className="flex items-center gap-2 text-white">
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt="Profile"
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <span className="w-8 h-8 rounded-full bg-[#8B5CF6] flex items-center justify-center">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    )}

                    <span>{user.name}</span>
                  </button>

                  {/* Dropdown */}
                  <div className="absolute right-0 pt-2 w-40 bg-[#141417] border border-[#8B5CF6]/30 rounded-lg hidden group-hover:block">
                    <button
                      onClick={() => navigate("/profile")}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-[#8B5CF6]/20"
                    >
                      Profile
                    </button>
                    <button
                      onClick={async () => {
                        await logout();
                        window.dispatchEvent(new Event("authChanged"));
                        navigate("/");
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#6D3AFF] via-[#8B5CF6] to-[#EC4899]"
                >
                  Login
                </Link>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-[#F5F5F7] text-xl"
              data-aos="fade-left"
            >
              <i className="ri-search-line"></i>
            </button>
          </div>
        </div>
      </div>

      {/* 📱 MOBILE MENU + SEARCH */}
      {open && (
        <div
          className="
      md:hidden
      fixed
      top-[72px]
      left-0
      w-full
      z-40
      bg-[#0E0E10]
      border-b border-[#8B5CF6]/20
    "
          data-aos="fade-down"
        >
          <div className="px-4 py-4 space-y-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search salons..."
              className="
                w-full px-4 py-2 rounded-xl
                bg-[#141417] text-[#F5F5F7]
                border border-[#8B5CF6]/30
              "
            />

            {results.map((salon, index) => (
              <Link
                key={salon.id}
                to={`/salon/${salon.slug}`}
                className="block py-2 border-b border-[#8B5CF6]/10 text-sm text-[#F5F5F7]"
                data-aos="fade-up"
                data-aos-delay={index * 70}
              >
                {salon.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
