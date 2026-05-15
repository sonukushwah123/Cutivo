export default function TrendingServicesSec() {
  const services = [
    {
      name: "Haircut + Beard",
      desc: "Most booked combo",
      price: "₹199",
      icon: "✂️",
    },
    {
      name: "Facial Glow",
      desc: "Instant skin glow",
      price: "₹499",
      icon: "✨",
    },
    {
      name: "Hair Spa",
      desc: "Repair & nourish",
      price: "₹699",
      icon: "💆‍♀️",
    },
    {
      name: "Bridal Makeup",
      desc: "Wedding special",
      price: "₹2999",
      icon: "👰",
    },
    {
      name: "Hair Coloring",
      desc: "Trendy shades",
      price: "₹999",
      icon: "🎨",
    },
    {
      name: "Head Massage",
      desc: "Stress relief",
      price: "₹399",
      icon: "🧠",
    },
  ];

  return (
    <section className="relative py-20 bg-[#0E0E10] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[280px] bg-[#EC4899]/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2
            data-aos="fade-up"
            className="text-3xl sm:text-4xl font-bold text-[#F5F5F7]"
          >
            Trending <span className="text-[#EC4899]">Services</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="120"
            className="mt-4 text-sm sm:text-base text-[#B5B5C0] max-w-2xl mx-auto"
          >
            Most popular services people are booking right now.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 [perspective:1200px]">
          {services.map((service, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="
                group relative rounded-2xl
                bg-[#141417]/80 border border-[#8B5CF6]/20
                backdrop-blur p-5 text-center
                transition-all duration-500 ease-out
                transform-gpu
                hover:-translate-y-3
                hover:rotate-x-[6deg]
                hover:rotate-y-[-6deg]
                hover:scale-[1.03]
                hover:border-[#EC4899]/60
                hover:shadow-[0_25px_50px_-12px_rgba(236,72,153,0.6)]
              "
            >
              {/* Glow Overlay */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0
                              group-hover:opacity-100 transition duration-500
                              bg-gradient-to-br from-[#8B5CF6]/10 to-[#EC4899]/10
                              pointer-events-none"
              />

              {/* Trending Badge */}
              <span
                className="absolute top-3 right-3 text-[10px] px-2 py-1 rounded-full
                               bg-gradient-to-r from-[#6D3AFF] to-[#EC4899]
                               text-white"
              >
                Trending
              </span>

              {/* Icon */}
              <div
                className="text-4xl mb-4 transition-transform duration-500
                           group-hover:translate-z-[40px]"
              >
                {service.icon}
              </div>

              {/* Name */}
              <h3
                className="text-sm sm:text-base font-semibold text-[#F5F5F7]
                           transition-transform duration-500
                           group-hover:translate-z-[30px]"
              >
                {service.name}
              </h3>

              {/* Description */}
              <p
                className="mt-1 text-xs text-[#B5B5C0]
                           transition-transform duration-500
                           group-hover:translate-z-[20px]"
              >
                {service.desc}
              </p>

              {/* Price */}
              <p
                className="mt-3 text-sm font-bold text-[#EC4899]
                           transition-transform duration-500
                           group-hover:translate-z-[25px]"
              >
                Starting {service.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
