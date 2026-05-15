import React from "react";

export default function HeroSec() {
  return (
    <section className="relative pt-28 md:pt-36 pb-20 bg-[#0E0E10] overflow-hidden">
      {/* 🌌 Background Glow */}
      <div className="absolute -top-32 -left-32 w-[420px] h-[420px] bg-[#8B5CF6]/20 blur-[120px] rounded-full" />
      <div className="absolute top-40 -right-32 w-[360px] h-[360px] bg-[#EC4899]/20 blur-[120px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-14 items-center">
        {/* ================= LEFT CONTENT ================= */}
        <div className="text-center md:text-left">
          {/* 🎉 Offer Badge */}
          <div
            data-aos="fade-down"
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full
                       bg-gradient-to-r from-[#6D3AFF]/20 to-[#EC4899]/20
                       border border-[#8B5CF6]/30 text-[#F5F5F7] text-xs sm:text-sm"
          >
            🎉 Flat{" "}
            <span className="text-[#EC4899] font-semibold">20% OFF</span>
            on First Booking
          </div>

          {/* Heading */}
          <h1
            data-aos="fade-right"
            className="font-bold text-[#F5F5F7] leading-tight
                       text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Book Your Perfect <br />
            <span className="bg-gradient-to-r from-[#6D3AFF] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              Salon Experience
            </span>
          </h1>

          {/* Subtitle */}
          <p
            data-aos="fade-right"
            data-aos-delay="150"
            className="mt-5 text-sm sm:text-base md:text-lg
                       text-[#B5B5C0] max-w-xl mx-auto md:mx-0"
          >
            Discover top‑rated salons near you. Easy booking • Trusted
            professionals • Instant offers.
          </p>

          {/* CTA */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <a
              href="#search"
              className="px-8 py-3 rounded-xl text-white font-semibold
                         bg-gradient-to-r from-[#6D3AFF] via-[#8B5CF6] to-[#EC4899]
                         hover:opacity-90 hover:shadow-[0_0_28px_rgba(139,92,246,0.6)]
                         transition"
            >
              Find Salons Near You
            </a>

            <a
              href="#offers"
              className="px-8 py-3 rounded-xl text-[#F5F5F7] font-medium
                         border border-[#8B5CF6]/40
                         hover:bg-[#8B5CF6]/10 transition"
            >
              View Offers
            </a>
          </div>

          {/* Stats */}
          <div
            data-aos="fade-up"
            data-aos-delay="450"
            className="mt-10 grid grid-cols-3 gap-4 max-w-md mx-auto md:mx-0"
          >
            {[
              { label: "Salons", value: "500+" },
              { label: "Customers", value: "10k+" },
              { label: "Rating", value: "⭐ 4.8" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-[#141417]/70 border border-[#8B5CF6]/20 backdrop-blur text-center"
              >
                <p className="text-lg font-bold text-[#F5F5F7]">{item.value}</p>
                <p className="text-xs text-[#B5B5C0]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= RIGHT MOCKUP ================= */}
        <div
          className="relative flex justify-center"
          data-aos="zoom-in"
          data-aos-delay="200"
        >
          {/* Phone Frame */}
          <div
            className="w-[260px] sm:w-[300px] bg-[#0B0B10] rounded-[32px]
                          border border-[#8B5CF6]/30 shadow-2xl
                          p-4 relative"
          >
            {/* App Header */}
            <div className="text-center mb-4">
              <p className="text-[#F5F5F7] font-semibold">Nearby Salons</p>
              <p className="text-xs text-[#B5B5C0]">Delhi • 2km radius</p>
            </div>

            {/* Salon Cards */}
            {[
              { name: "Royal Cut Salon", price: "₹199" },
              { name: "Glow Studio", price: "₹249" },
              { name: "Urban Style Hub", price: "₹299" },
            ].map((salon, index) => (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={400 + index * 120}
                className="mb-3 p-3 rounded-xl bg-[#141417]/80
                           border border-[#8B5CF6]/20"
              >
                <p className="text-sm text-[#F5F5F7] font-medium">
                  {salon.name}
                </p>
                <p className="text-xs text-[#B5B5C0]">Haircut • Beard • Spa</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-[#EC4899]">
                    ⭐ 4.{index + 5}
                  </span>
                  <span className="text-xs text-[#8B5CF6] font-semibold">
                    {salon.price}
                  </span>
                </div>
              </div>
            ))}

            {/* Floating Glow */}
            <div
              className="absolute -bottom-10 left-1/2 -translate-x-1/2
                            w-40 h-40 bg-[#8B5CF6]/30 blur-[80px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
