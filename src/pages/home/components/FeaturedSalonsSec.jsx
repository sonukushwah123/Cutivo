import { Link } from "react-router-dom";
import { MOCK_SALONS } from "../../salons/MockSalons";
import { createSlug } from "../../../utility/CreateSlug";

export default function FeaturedSalonsSec() {
  const featuredSalons = MOCK_SALONS.slice(0, 4);

  const salons = [
    {
      name: "Royal Cut Salon",
      area: "Connaught Place",
      rating: "4.9",
      price: "₹199",
    },
    {
      name: "Glow Studio",
      area: "Karol Bagh",
      rating: "4.8",
      price: "₹249",
    },
    {
      name: "Urban Style Hub",
      area: "Rajouri Garden",
      rating: "4.7",
      price: "₹299",
    },
    {
      name: "Elite Grooming",
      area: "Lajpat Nagar",
      rating: "4.8",
      price: "₹279",
    },
  ];

  return (
    <section className="relative py-20 bg-[#0E0E10] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#8B5CF6]/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <h2
            data-aos="fade-up"
            className="text-3xl sm:text-4xl font-bold text-[#F5F5F7]"
          >
            Featured <span className="text-[#8B5CF6]">Top Rated</span> Salons
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="120"
            className="mt-4 text-sm sm:text-base text-[#B5B5C0] max-w-2xl mx-auto"
          >
            Hand‑picked salons with top ratings, premium services and best
            offers near you.
          </p>
        </div>

        {/* Salon Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 [perspective:1200px]">
          {featuredSalons.map((salon, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 120}
              className="
  group relative rounded-2xl bg-[#141417]/80
  border border-[#8B5CF6]/20 backdrop-blur p-5
  transition-all duration-500 ease-out
  transform-gpu
  hover:-translate-y-3
  hover:rotate-x-[6deg]
  hover:rotate-y-[-6deg]
  hover:scale-[1.02]
  hover:border-[#EC4899]/60
  hover:shadow-[0_30px_60px_-15px_rgba(139,92,246,0.6)]
"
            >
              {/* Top */}
              <div className="flex justify-between items-center mb-3">
                <span
                  className="text-xs px-3 py-1 rounded-full
                                 bg-gradient-to-r from-[#6D3AFF]/20 to-[#EC4899]/20
                                 text-[#F5F5F7]"
                >
                  ⭐ {salon.rating}
                </span>
                <span className="text-xs text-[#EC4899] font-semibold">
                  TOP
                </span>
              </div>

              {/* Name */}
              <h3
                className="text-lg font-semibold text-[#F5F5F7]
               transition-transform duration-500
               group-hover:translate-z-[30px]"
              >
                {salon.name}
              </h3>

              <p
                className="text-sm text-[#B5B5C0] mt-1
              transition-transform duration-500
              group-hover:translate-z-[20px]"
              >
                {salon.area}
              </p>

              {/* Services */}
              <p
                className="text-xs text-[#8A8A95] mt-2
              transition-transform duration-500
              group-hover:translate-z-[15px]"
              >
                Haircut • Beard • Spa
              </p>

              {/* Price + CTA */}
              <div className="mt-5 flex items-center justify-between">
                <span className="text-[#8B5CF6] font-bold text-sm">
                  Starting {salon.price}
                </span>

                <Link
                  to={`/booking/${createSlug(salon.name)}`}
                  state={{ salon }}
                  className="
    text-sm px-4 py-2 rounded-lg text-white
    bg-gradient-to-r from-[#6D3AFF] to-[#EC4899]
    transition-all duration-500
    group-hover:translate-z-[40px]
    group-hover:scale-105
  "
                >
                  Book
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div
          data-aos="fade-up"
          data-aos-delay="500"
          className="mt-14 text-center"
        >
          <Link
            to="/salon"
            onClick={() => window.scrollTo(0, 0)}
            className="inline-block px-8 py-3 rounded-xl
                       border border-[#8B5CF6]/40
                       text-[#F5F5F7]
                       hover:bg-[#8B5CF6]/10 transition"
          >
            View All Salons →
          </Link>
        </div>
      </div>
    </section>
  );
}
