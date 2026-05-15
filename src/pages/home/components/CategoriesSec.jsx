export default function CategoriesSec() {
  const categories = [
    {
      title: "Men’s Cuts",
      subtitle: "Haircut • Beard • Styling",
      icon: "✂️",
    },
    {
      title: "Women’s Salon",
      subtitle: "Hair • Makeup • Styling",
      icon: "💇‍♀️",
    },
    {
      title: "Spa & Relax",
      subtitle: "Massage • Therapy • Care",
      icon: "💆‍♂️",
    },
    {
      title: "Bridal Makeup",
      subtitle: "Bridal • Party • Events",
      icon: "👰",
    },
    {
      title: "Hair Color",
      subtitle: "Global • Highlights • Care",
      icon: "🎨",
    },
    {
      title: "Skin Care",
      subtitle: "Facial • Cleanup • Glow",
      icon: "✨",
    },
  ];

  return (
    <section className="relative py-20 bg-[#0E0E10] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-24 right-1/2 translate-x-1/2 w-[480px] h-[280px] bg-[#8B5CF6]/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2
            data-aos="fade-up"
            className="text-3xl sm:text-4xl font-bold text-[#F5F5F7]"
          >
            Browse by <span className="text-[#8B5CF6]">Categories</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="120"
            className="mt-4 text-sm sm:text-base text-[#B5B5C0] max-w-2xl mx-auto"
          >
            Choose services you need and find the best salons instantly.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 [perspective:1200px]">
          {categories.map((cat, index) => (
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

              {/* Icon */}
              <div
                className="text-4xl mb-4 transition-transform duration-500
                           group-hover:translate-z-[40px]"
              >
                {cat.icon}
              </div>

              {/* Title */}
              <h3
                className="text-sm sm:text-base font-semibold text-[#F5F5F7]
                           transition-transform duration-500
                           group-hover:translate-z-[30px]"
              >
                {cat.title}
              </h3>

              {/* Subtitle */}
              <p
                className="mt-1 text-xs text-[#B5B5C0]
                           transition-transform duration-500
                           group-hover:translate-z-[20px]"
              >
                {cat.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
