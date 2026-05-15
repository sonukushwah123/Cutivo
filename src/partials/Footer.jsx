import { Link } from "react-router-dom";
import Logo from "../assets/img/logo.png";

export default function Footer() {
  const socialIcons = [
    { tooltip: "Website", icon: "ri-global-line" },
    { tooltip: "Instagram", icon: "ri-instagram-line" },
    { tooltip: "Twitter", icon: "ri-twitter-x-line" },
    { tooltip: "YouTube", icon: "ri-youtube-line" },
  ];

  return (
    <footer className="relative bg-[#0B0B0E] pt-20 pb-10 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[300px] bg-[#8B5CF6]/20 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* ================= TOP GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-[#8B5CF6]/20">
          {/* ================= BRAND ================= */}
          <div data-aos="fade-up" className="lg:col-span-2">
            <Link to="/">
              <img
                src={Logo}
                alt="Cutivo"
                className="max-h-16 max-w-[200px] hover:scale-105 transition duration-300"
              />
            </Link>

            <p className="mt-4 text-sm text-[#B5B5C0] leading-relaxed max-w-sm">
              Cutivo helps you discover top‑rated salons near you, compare
              prices, grab offers and book instantly.
            </p>

            {/* CTA FOR SALONS */}
            <Link
              to="/vendor-signup"
              className="
                inline-block mt-5
                px-5 py-2.5
                rounded-xl
                bg-gradient-to-r from-[#6D3AFF] to-[#EC4899]
                text-sm font-medium text-white
                hover:opacity-90
                hover:shadow-[0_0_30px_rgba(236,72,153,0.6)]
                transition
              "
            >
              List Your Salon on Cutivo
            </Link>

            {/* Social Icons */}
            <div className="mt-6 flex gap-4">
              {socialIcons.map((item, i) => (
                <span
                  key={i}
                  className="w-10 h-10 flex items-center justify-center
                    rounded-full bg-[#141417]
                    border border-[#8B5CF6]/30
                    text-[#F5F5F7] text-lg
                    hover:bg-[#8B5CF6]/20
                    transition cursor-pointer"
                  title={item.tooltip}
                >
                  <i className={item.icon}></i>
                </span>
              ))}
            </div>
          </div>

          {/* ================= COMPANY ================= */}
          <div data-aos="fade-up" data-aos-delay="100">
            <h4 className="text-sm font-semibold text-[#F5F5F7] mb-4">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-[#B5B5C0]">
              <li>
                <Link to="/about-us" className="hover:text-[#EC4899]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-[#EC4899]">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#EC4899]">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#EC4899]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* ================= FOR USERS ================= */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h4 className="text-sm font-semibold text-[#F5F5F7] mb-4">
              For Users
            </h4>
            <ul className="space-y-3 text-sm text-[#B5B5C0]">
              <li>
                <Link to="/salon" className="hover:text-[#EC4899]">
                  Find Salons
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-[#EC4899]">
                  Offers
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-[#EC4899]">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/download-app" className="hover:text-[#EC4899]">
                  Download App
                </Link>
              </li>
            </ul>
          </div>

          {/* ================= FOR BUSINESS ================= */}
          <div data-aos="fade-up" data-aos-delay="300">
            <h4 className="text-sm font-semibold text-[#F5F5F7] mb-4">
              For Business
            </h4>
            <ul className="space-y-3 text-sm text-[#B5B5C0]">
              <li>
                <Link
                  to="/vendor-signup"
                  className="hover:text-[#EC4899] font-medium"
                >
                  Register Your Salon
                </Link>
              </li>
              <li>
                <Link to="/vendor-login" className="hover:text-[#EC4899]">
                  Vendor Login
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A8A95]">
          <p>© {new Date().getFullYear()} Cutivo. All rights reserved.</p>

          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-[#EC4899]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#EC4899]">
              Terms
            </Link>
            <Link to="/support" className="hover:text-[#EC4899]">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
