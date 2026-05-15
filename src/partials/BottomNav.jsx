import { Link, useLocation, useNavigate } from "react-router-dom";
import { getLoggedInUser } from "../utility/Auth";

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = getLoggedInUser();

  const isActive = (path) =>
    location.pathname === path ? "text-[#EC4899]" : "text-[#B5B5C0]";

  return (
    <nav
      className="
        fixed bottom-0 left-0 w-full z-50 md:hidden
        bg-[#0E0E10]/90 backdrop-blur-xl
        border-t border-[#8B5CF6]/20
      "
    >
      <div className="flex justify-around items-center py-2 text-xs">
        <Link to="/" className={`flex flex-col items-center ${isActive("/")}`}>
          <span className="text-lg">🏠</span>
          Home
        </Link>

        <Link
          to="/salon"
          className={`flex flex-col items-center ${isActive("/salon")}`}
        >
          <span className="text-lg">✂️</span>
          Salons
        </Link>

        <button
          onClick={() => navigate("/search")}
          className="flex flex-col items-center text-[#B5B5C0]"
        >
          <span className="text-lg">🔍</span>
          Search
        </button>

        {user ? (
          <Link
            to="/profile"
            className={`flex flex-col items-center ${isActive("/profile")}`}
          >
            {user.avatar ? (
              <img
                src={user.avatar}
                className="w-6 h-6 rounded-full object-cover"
                alt="profile"
              />
            ) : (
              <span className="text-lg">👤</span>
            )}
            Profile
          </Link>
        ) : (
          <Link
            to="/login"
            className={`flex flex-col items-center ${isActive("/login")}`}
          >
            <span className="text-lg">🔐</span>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
