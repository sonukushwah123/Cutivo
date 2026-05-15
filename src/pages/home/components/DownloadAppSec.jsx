import ContactForm from "./ContactForm";

export default function DownloadAppSec() {
  return (
    <section className="relative py-20 bg-[#0E0E10] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[320px] bg-[#EC4899]/25 blur-[140px]" />
      <div className="absolute bottom-0 -right-32 w-[420px] h-[420px] bg-[#8B5CF6]/20 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center
                     bg-[#141417]/80 border border-[#8B5CF6]/30
                     rounded-3xl p-8 sm:p-12 backdrop-blur"
          data-aos="zoom-in"
        >
          {/* LEFT CONTENT */}
          <div>
            {/* Badge */}
            <div
              data-aos="fade-right"
              className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full
                         bg-gradient-to-r from-[#6D3AFF]/20 to-[#EC4899]/20
                         border border-[#8B5CF6]/30 text-[#F5F5F7] text-xs sm:text-sm"
            >
              📲 Download the App
            </div>

            {/* Heading */}
            <h2
              data-aos="fade-right"
              data-aos-delay="120"
              className="text-3xl sm:text-4xl font-bold text-[#F5F5F7] leading-tight"
            >
              Book Salons Faster <br />
              with the <span className="text-[#EC4899]">Cutivo App</span>
            </h2>

            {/* Description */}
            <p
              data-aos="fade-right"
              data-aos-delay="220"
              className="mt-5 text-sm sm:text-base text-[#B5B5C0] max-w-lg"
            >
              Find nearby salons, compare prices, grab exclusive offers and book
              instantly — all from your mobile.
            </p>

            {/* Features */}
            <ul
              data-aos="fade-right"
              data-aos-delay="320"
              className="mt-6 space-y-3 text-sm text-[#B5B5C0]"
            >
              <li>✅ Instant booking & live availability</li>
              <li>✅ App‑only discounts & rewards</li>
              <li>✅ Secure online payments</li>
            </ul>

            {/* Store Buttons */}
            <div
              data-aos="fade-up"
              data-aos-delay="420"
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#"
                className="flex items-center justify-center gap-3 px-6 py-3 rounded-xl
                           bg-gradient-to-r from-[#6D3AFF] to-[#8B5CF6]
                           text-white font-semibold text-sm
                           hover:opacity-90 hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]
                           transition"
              >
                <span className="text-xl">📱</span> Google Play
              </a>

              <a
                href="#"
                className="flex items-center justify-center gap-3 px-6 py-3 rounded-xl
                           bg-gradient-to-r from-[#EC4899] to-[#6D3AFF]
                           text-white font-semibold text-sm
                           hover:opacity-90 hover:shadow-[0_0_25px_rgba(236,72,153,0.6)]
                           transition"
              >
                <span className="text-xl">🍎</span> App Store
              </a>
            </div>
          </div>

          {/* RIGHT MOCKUP */}
          <div
            className="relative flex justify-center"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            {/* Phone Mockup */}
           <ContactForm/>

            {/* Floating Glow */}
            <div className="absolute inset-0 blur-[120px] bg-[#8B5CF6]/20 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
