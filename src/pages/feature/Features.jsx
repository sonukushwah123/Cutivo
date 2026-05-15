import { Link, useNavigate } from "react-router-dom";

const FEATURES = [
  {
    title: "Easy Salon Discovery",
    desc: "Find nearby salons with smart search, filters, and real-time availability.",
    icon: "ri-search-eye-line",
  },
  {
    title: "Verified Salons",
    desc: "All salons are verified to ensure quality service and trusted professionals.",
    icon: "ri-shield-check-line",
  },
  {
    title: "Instant Booking",
    desc: "Book appointments instantly without phone calls or waiting.",
    icon: "ri-calendar-check-line",
  },
  {
    title: "Wishlist & Favorites",
    desc: "Save your favorite salons and services for quick access anytime.",
    icon: "ri-heart-3-line",
  },
  {
    title: "Secure Payments",
    desc: "Multiple payment options with 100% secure transactions.",
    icon: "ri-secure-payment-line",
  },
  {
    title: "Ratings & Reviews",
    desc: "Check genuine reviews and ratings before booking.",
    icon: "ri-star-smile-line",
  },
  {
    title: "Profile & History",
    desc: "Manage profile, bookings, rewards, and preferences easily.",
    icon: "ri-user-settings-line",
  },
  {
    title: "Loyalty Rewards",
    desc: "Earn points on every booking and redeem exciting discounts.",
    icon: "ri-gift-line",
  },
];

export default function Features() {
  const navigate = useNavigate();
  return (
    <section className="min-h-screen bg-[#0E0E10] px-4 py-28">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-14" data-aos="fade-up">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Why Choose <span className="text-[#EC4899]">Cutivo</span>?
          </h1>
          <p className="text-[#B5B5C0] mt-4 text-sm md:text-base">
            Everything you need to discover, book, and manage salon services —
            all in one place.
          </p>
        </div>

        {/* FEATURES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((item, i) => (
            <div
              key={i}
              data-aos="zoom-in"
              data-aos-delay={i * 80}
              className="bg-[#141417]/80 border border-[#8B5CF6]/30 rounded-2xl p-6
                         hover:border-[#EC4899]/50 transition group"
            >
              <div
                className="w-12 h-12 flex items-center justify-center rounded-xl
                              bg-gradient-to-r from-[#6D3AFF] to-[#EC4899]
                              text-white text-2xl mb-4"
              >
                <i className={item.icon}></i>
              </div>

              <h3 className="text-white font-semibold mb-2">{item.title}</h3>

              <p className="text-sm text-[#B5B5C0] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16" data-aos="fade-up">
          <h2 className="text-xl md:text-2xl font-semibold text-white mb-4">
            Ready to book your next look?
          </h2>

          <button
            onClick={() => {
              navigate("/salon");
              window.scrollTo(0, 0);
            }}
            className="inline-block px-8 py-3 rounded-xl
                       bg-gradient-to-r from-[#6D3AFF] to-[#EC4899]
                       text-white text-sm font-medium
                       hover:scale-105 transition"
          >
            Explore Salons
          </button>
        </div>
      </div>
    </section>
  );
}
