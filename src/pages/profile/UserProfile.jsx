import { Link, useNavigate } from "react-router-dom";

/* ===== Local Helpers ===== */
const getLoggedInUser = () => {
  const id = localStorage.getItem("loggedInUserId");
  const users = JSON.parse(localStorage.getItem("users")) || [];
  return users.find((u) => u.id === id);
};

export default function UserProfile() {
  const navigate = useNavigate();
  const user = getLoggedInUser();

  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <section className="min-h-screen bg-[#0E0E10] px-4 py-28">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* ================= LEFT SIDEBAR ================= */}
        <aside className="bg-[#141417]/80 border border-[#8B5CF6]/30 rounded-2xl p-6 text-center">
          <div className="w-24 h-24 overflow-hidden mx-auto rounded-full bg-gradient-to-r from-[#6D3AFF] to-[#EC4899] flex items-center justify-center text-3xl text-white font-bold">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl text-white font-bold">
                {user.name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          <h3 className="mt-4 text-lg font-semibold text-white">{user.name}</h3>
          <p className="text-sm text-[#B5B5C0]">{user.email}</p>

          <button
            onClick={() => {
              navigate("/edit-profile");
            }}
            className="mt-4 w-full text-sm py-2 rounded-lg
                       bg-gradient-to-r from-[#6D3AFF] to-[#EC4899]
                       text-white"
          >
            Edit Profile
          </button>

          <button
            onClick={() => {
              localStorage.removeItem("loggedInUserId");
              navigate("/login");
            }}
            className="mt-3 w-full text-sm py-2 rounded-lg
                       border border-[#EC4899]/40 text-[#EC4899]"
          >
            Logout
          </button>
        </aside>

        {/* ================= MAIN CONTENT ================= */}
        <main className="lg:col-span-3 space-y-6">
          {/* PROFILE INFO */}
          <div className="bg-[#141417]/80 border border-[#8B5CF6]/30 rounded-2xl p-6">
            <h2 className="text-white text-lg font-semibold mb-4">
              Profile Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <Info label="Full Name" value={user.name} />
              <Info label="Email" value={user.email} />
              <Info label="Phone" value={user.phone} />
              <Info label="Location" value={user.location || "Not set"} />
            </div>
          </div>

          {/* BOOKING HISTORY */}
          <Section title="Booking History">
            <EmptyState text="No bookings yet" />
          </Section>

          {/* FAVORITES */}
          <Section title="Favorite Salons">
            <EmptyState text="No salons added to wishlist" />
          </Section>

          {/* PAYMENT METHODS */}
          <Section title="Payment Methods">
            <EmptyState text="No saved payment methods" />
          </Section>

          {/* REVIEWS */}
          <Section title="Reviews & Ratings">
            <EmptyState text="You haven't reviewed any salon yet" />
          </Section>

          {/* LOYALTY POINTS */}
          <div
            className="bg-gradient-to-r from-[#6D3AFF]/20 to-[#EC4899]/20
                          border border-[#8B5CF6]/30 rounded-2xl p-6 text-center"
          >
            <p className="text-sm text-[#B5B5C0]">Loyalty Points</p>
            <p className="text-3xl font-bold text-white mt-2">120</p>
            <p className="text-xs text-[#B5B5C0] mt-1">
              Use points to get discounts on bookings
            </p>
          </div>
        </main>
      </div>
    </section>
  );
}

/* ===== SMALL COMPONENTS ===== */
const Info = ({ label, value }) => (
  <div>
    <p className="text-xs text-[#B5B5C0]">{label}</p>
    <p className="text-white">{value}</p>
  </div>
);

const Section = ({ title, children }) => (
  <div className="bg-[#141417]/80 border border-[#8B5CF6]/30 rounded-2xl p-6">
    <h3 className="text-white font-semibold mb-3">{title}</h3>
    {children}
  </div>
);

const EmptyState = ({ text }) => (
  <p className="text-sm text-[#8A8A95]">{text}</p>
);
