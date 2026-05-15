import { Link, useParams } from "react-router-dom";
import { MOCK_SALONS } from "../salons/MockSalons";
import { createSlug } from "../../utility/CreateSlug";

export default function SalonDetail() {
  const { slug } = useParams();
  const salon = MOCK_SALONS.find((s) => createSlug(s.name) === slug);

  if (!salon) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0E0E10] text-white">
        Salon not found
      </div>
    );
  }

  return (
    <section className="pt-20 pb-24 bg-[#0E0E10] text-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-4 space-y-16">
        {/* ================= HERO ================= */}
        <div
          data-aos="fade-up"
          className="grid gap-6 md:grid-cols-2 items-start"
        >
          {/* Images */}
          <div className="grid grid-cols-2 gap-3">
            <img
              src={salon.image}
              alt={salon.name}
              className="col-span-2 h-56 md:h-72 w-full object-cover rounded-2xl"
            />
          </div>

          {/* Info */}
          <div className="space-y-4">
            <h1 className="text-2xl md:text-4xl font-bold">{salon.name}</h1>

            <div className="flex flex-wrap gap-4 text-sm text-[#B5B5C0]">
              <span>
                ⭐ {salon.rating} ({salon.reviews} reviews)
              </span>
              <span>{salon.distance}</span>
            </div>

            <p className="text-sm text-[#B5B5C0]">{salon.address}</p>

            {/* Quick Info */}
            <div className="text-sm text-[#B5B5C0] space-y-1">
              <p>🕒 {salon.timings.days}</p>
              <p>
                {salon.timings.open} – {salon.timings.close}
              </p>
              <p>📞 {salon.phone}</p>
            </div>

            {/* CTA */}
            <Link
              to={`/booking/${slug}`}
              state={{ salon }}
              className="
    w-full md:w-auto
    mt-4
    inline-block
    text-center
    px-6 py-3
    rounded-xl
    bg-gradient-to-r from-[#6D3AFF] to-[#EC4899]
    text-white font-medium
  "
            >
              Book Appointment
            </Link>
          </div>
        </div>

        {/* ================= ABOUT ================= */}
        <div data-aos="fade-up">
          <h2 className="text-xl md:text-2xl font-semibold mb-4">
            About Salon
          </h2>
          <p className="text-[#B5B5C0] text-sm md:text-base leading-relaxed">
            {salon.about}
          </p>
        </div>

        {/* ================= SERVICES ================= */}
        <div data-aos="fade-up">
          <h2 className="text-xl md:text-2xl font-semibold mb-6">
            Services & Pricing
          </h2>

          <div className="space-y-10">
            {salon.services.map((cat, i) => (
              <div key={i}>
                <h3 className="text-lg font-semibold mb-4">{cat.category}</h3>

                <div className="space-y-3">
                  {cat.items.map((s, j) => (
                    <div
                      key={j}
                      className="
                        flex justify-between items-center
                        p-4
                        rounded-xl
                        bg-[#141417]
                        border border-[#8B5CF6]/20
                      "
                    >
                      <div>
                        <p className="font-medium">{s.name}</p>
                        <p className="text-xs text-[#B5B5C0]">⏱ {s.duration}</p>
                      </div>

                      <div className="text-right">
                        <p className="text-[#EC4899] font-semibold">
                          ₹{s.price}
                        </p>
                        <button
                          className="
                          mt-2
                          px-3 py-1
                          text-xs
                          rounded-lg
                          bg-[#8B5CF6]/20
                          text-[#DADAFE]
                        "
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= STAFF ================= */}
        <div data-aos="fade-up">
          <h2 className="text-xl md:text-2xl font-semibold mb-6">
            Our Stylists
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {salon.staff.map((st, i) => (
              <div
                key={i}
                className="
                  p-5
                  rounded-2xl
                  bg-[#141417]
                  border border-[#8B5CF6]/20
                  text-center
                "
              >
                <img
                  src={st.avatar}
                  alt={st.name}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full mx-auto mb-3"
                />
                <h4 className="font-semibold text-sm md:text-base">
                  {st.name}
                </h4>
                <p className="text-xs text-[#B5B5C0]">{st.role}</p>
                <p className="text-xs text-[#B5B5C0]">{st.experience}</p>
                <p className="text-sm mt-1">⭐ {st.rating}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
