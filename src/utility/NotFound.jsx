import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="min-h-screen bg-[#0E0E10] flex items-center justify-center px-4">
      <div className="max-w-xl w-full text-center">
        {/* Glow */}
        <div className="absolute inset-0 -z-10">
          <div className="w-[420px] h-[280px] bg-[#8B5CF6]/20 blur-[140px] mx-auto mt-20" />
        </div>

        {/* 404 Text */}
        <h1
          data-aos="zoom-in"
          className="text-7xl sm:text-8xl font-extrabold
                     bg-gradient-to-r from-[#6D3AFF] to-[#EC4899]
                     bg-clip-text text-transparent"
        >
          404
        </h1>

        <h2
          data-aos="fade-up"
          data-aos-delay="120"
          className="mt-4 text-xl sm:text-2xl font-semibold text-[#F5F5F7]"
        >
          Page Not Found
        </h2>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-3 text-sm sm:text-base text-[#B5B5C0]"
        >
          Oops! The page you’re looking for doesn’t exist or has been moved.
        </p>

        {/* Buttons */}
        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/"
            className="
              px-6 py-3 rounded-xl
              bg-gradient-to-r from-[#6D3AFF] to-[#EC4899]
              text-white text-sm font-medium
              hover:opacity-90
              hover:shadow-[0_0_30px_rgba(236,72,153,0.6)]
              transition
            "
          >
            Go to Home
          </Link>

          <Link
            to="/salon"
            className="
              px-6 py-3 rounded-xl
              border border-[#8B5CF6]/40
              text-[#F5F5F7] text-sm font-medium
              hover:bg-[#8B5CF6]/10
              transition
            "
          >
            Explore Salons
          </Link>
        </div>

        {/* Small hint */}
        <p
          data-aos="fade-up"
          data-aos-delay="400"
          className="mt-8 text-xs text-[#8A8A95]"
        >
          If you think this is a mistake, please contact support.
        </p>
      </div>
    </section>
  );
}
