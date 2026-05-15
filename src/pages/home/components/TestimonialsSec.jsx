export default function TestimonialsSec() {
  const testimonials = [
    {
      name: "Amit Sharma",
      role: "Customer",
      review:
        "Cutivo made booking salons super easy. Great service and amazing discounts!",
      rating: 5,
    },
    {
      name: "Neha Verma",
      role: "Customer",
      review:
        "Best salon booking app. The nearby salons feature saved me a lot of time.",
      rating: 4,
    },
    {
      name: "Rahul Singh",
      role: "Customer",
      review: "Very smooth experience. Loved the UI and quick booking process.",
      rating: 5,
    },
  ];

  return (
    <section className="relative py-20 bg-[#0E0E10] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[280px] bg-[#8B5CF6]/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2
            data-aos="fade-up"
            className="text-3xl sm:text-4xl font-bold text-[#F5F5F7]"
          >
            What Our <span className="text-[#8B5CF6]">Customers Say</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="120"
            className="mt-4 text-sm sm:text-base text-[#B5B5C0] max-w-2xl mx-auto"
          >
            Real reviews from real users who trust Cutivo for their salon
            bookings.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 [perspective:1200px]">
          {testimonials.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 120}
              className="
                group relative rounded-2xl
                bg-[#141417]/80 border border-[#8B5CF6]/20
                backdrop-blur p-6
                transition-all duration-500 ease-out
                transform-gpu
                hover:-translate-y-3
                hover:rotate-x-[6deg]
                hover:rotate-y-[-6deg]
                hover:scale-[1.03]
                hover:border-[#EC4899]/60
                hover:shadow-[0_25px_50px_-12px_rgba(139,92,246,0.6)]
              "
            >
              {/* Glow Overlay */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0
                              group-hover:opacity-100 transition duration-500
                              bg-gradient-to-br from-[#8B5CF6]/10 to-[#EC4899]/10
                              pointer-events-none"
              />

              {/* Rating */}
              <div
                className="mb-3 text-[#EC4899] text-sm
                           transition-transform duration-500
                           group-hover:translate-z-[30px]"
              >
                {"⭐".repeat(item.rating)}
              </div>

              {/* Review */}
              <p
                className="text-sm text-[#B5B5C0]
                           transition-transform duration-500
                           group-hover:translate-z-[25px]"
              >
                “{item.review}”
              </p>

              {/* User */}
              <div
                className="mt-5 flex items-center gap-3
                           transition-transform duration-500
                           group-hover:translate-z-[40px]"
              >
                {/* Avatar */}
                <div
                  className="w-10 h-10 rounded-full
                                bg-gradient-to-r from-[#6D3AFF] to-[#EC4899]
                                flex items-center justify-center
                                text-white font-bold"
                >
                  {item.name.charAt(0)}
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#8A8A95]">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
