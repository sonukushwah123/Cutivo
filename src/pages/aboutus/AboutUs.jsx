import { Link, useNavigate } from "react-router-dom";

export default function AboutUs() {
  const navigate = useNavigate();
  return (
    <section className="pt-24 pb-20 bg-[#0E0E10] text-[#F5F5F7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 space-y-28">
        {/* ================= HERO ================= */}
        <div className="text-center max-w-4xl mx-auto" data-aos="fade-up">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            About <span className="text-[#EC4899]">Cutivo</span>
          </h1>
          <p className="mt-6 text-xl text-[#B5B5C0] leading-relaxed">
            Cutivo is a dedicated hair salon discovery and booking platform,
            built to transform how people find trusted hairstylists, barbers,
            and grooming professionals near them.
          </p>
        </div>

        {/* ================= INTRO ================= */}
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div data-aos="fade-right">
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
              alt="Hair Salon Interior"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div data-aos="fade-left" className="space-y-6">
            <h2 className="text-3xl font-semibold">
              A Smarter Hair Salon Experience
            </h2>
            <p className="text-[#B5B5C0] leading-relaxed">
              Haircuts, styling and grooming are personal experiences. Yet,
              finding a reliable hair salon often depends on word-of-mouth,
              uncertainty or long waiting times.
            </p>
            <p className="text-[#B5B5C0] leading-relaxed">
              Cutivo changes this by bringing verified hair salons, skilled
              barbers and professional hairstylists onto one digital platform
              where trust, transparency and convenience come together.
            </p>
          </div>
        </div>

        {/* ================= VISION & MISSION ================= */}
        <div className="grid md:grid-cols-2 gap-10">
          <div
            className="p-10 rounded-3xl bg-[#141417] border border-[#8B5CF6]/25"
            data-aos="zoom-in"
          >
            <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
            <p className="text-[#B5B5C0] leading-relaxed">
              To become India’s most trusted digital platform for hair salons,
              where customers confidently discover the best grooming services
              and salons grow sustainably through technology.
            </p>
          </div>

          <div
            className="p-10 rounded-3xl bg-[#141417] border border-[#EC4899]/25"
            data-aos="zoom-in"
            data-aos-delay="150"
          >
            <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
            <ul className="list-disc pl-6 space-y-3 text-[#B5B5C0]">
              <li>Simplify hair salon discovery and booking</li>
              <li>Help barbers & hairstylists go digital</li>
              <li>Promote transparency in pricing & services</li>
              <li>Enhance customer experience through technology</li>
            </ul>
          </div>
        </div>

        {/* ================= FOR CUSTOMERS ================= */}
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div data-aos="fade-right" className="space-y-6">
            <h2 className="text-3xl font-semibold">For Customers</h2>
            <p className="text-[#B5B5C0] leading-relaxed">
              Cutivo is designed for people who care about their hair and
              grooming. Whether it’s a quick trim, a stylish haircut or a full
              grooming session, Cutivo helps you choose the right salon with
              confidence.
            </p>
            <ul className="space-y-3 text-[#B5B5C0]">
              <li>✔ Discover nearby hair salons & barber shops</li>
              <li>✔ View real photos, services & pricing</li>
              <li>✔ Check genuine ratings & reviews</li>
              <li>✔ Book appointments without waiting</li>
            </ul>
          </div>

          <div data-aos="fade-left">
            <img
              src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250"
              alt="Hair Styling Customer"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>

        {/* ================= FOR SALON OWNERS ================= */}
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div data-aos="fade-right">
            <img
              src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1"
              alt="Barber Cutting Hair"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div data-aos="fade-left" className="space-y-6">
            <h2 className="text-3xl font-semibold">For Hair Salon Owners</h2>
            <p className="text-[#B5B5C0] leading-relaxed">
              Cutivo empowers hair salon owners, barbers and stylists to build a
              strong digital presence, attract new customers and manage their
              business efficiently without technical headaches.
            </p>
            <ul className="space-y-3 text-[#B5B5C0]">
              <li>✔ Online salon profile & service listing</li>
              <li>✔ Appointment & schedule management</li>
              <li>✔ Increased local visibility</li>
              <li>✔ Business growth through insights</li>
            </ul>
          </div>
        </div>

        {/* ================= WHY CUTIVO ================= */}
        {/* ================= WHY CUTIVO ================= */}
        <div
          className="text-center max-w-4xl mx-auto space-y-6"
          data-aos="fade-up"
        >
          <h2 className="text-3xl font-bold">Why Choose Cutivo?</h2>
          <p className="text-[#B5B5C0] leading-relaxed">
            Cutivo is not just a salon booking app — it is a platform built for
            the hair grooming industry. We focus on quality, trust and growth,
            ensuring every haircut begins with confidence and ends with
            satisfaction.
          </p>
        </div>

        {/* ================= KEY FEATURES GRID ================= */}
        <div>
          <h2
            className="text-3xl font-bold text-center mb-12"
            data-aos="fade-up"
          >
            What Makes Us Different
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div
              className="p-8 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/10 to-transparent border border-[#8B5CF6]/20"
              data-aos="flip-left"
            >
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-3">Smart Search</h3>
              <p className="text-[#B5B5C0]">
                Find the perfect salon near you with advanced filters for
                services, price range, ratings and availability.
              </p>
            </div>

            <div
              className="p-8 rounded-2xl bg-gradient-to-br from-[#EC4899]/10 to-transparent border border-[#EC4899]/20"
              data-aos="flip-left"
              data-aos-delay="100"
            >
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold mb-3">Verified Reviews</h3>
              <p className="text-[#B5B5C0]">
                Read authentic reviews from real customers. Every rating is
                verified to ensure transparency and trust.
              </p>
            </div>

            <div
              className="p-8 rounded-2xl bg-gradient-to-br from-[#10B981]/10 to-transparent border border-[#10B981]/20"
              data-aos="flip-left"
              data-aos-delay="200"
            >
              <div className="text-5xl mb-4">📅</div>
              <h3 className="text-xl font-semibold mb-3">Instant Booking</h3>
              <p className="text-[#B5B5C0]">
                Book your appointment in seconds with real-time availability. No
                more waiting on calls or uncertainty.
              </p>
            </div>

            <div
              className="p-8 rounded-2xl bg-gradient-to-br from-[#F59E0B]/10 to-transparent border border-[#F59E0B]/20"
              data-aos="flip-left"
              data-aos-delay="300"
            >
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-semibold mb-3">
                Transparent Pricing
              </h3>
              <p className="text-[#B5B5C0]">
                See complete service menus with clear pricing before you book.
                No hidden charges, no surprises.
              </p>
            </div>

            <div
              className="p-8 rounded-2xl bg-gradient-to-br from-[#06B6D4]/10 to-transparent border border-[#06B6D4]/20"
              data-aos="flip-left"
              data-aos-delay="400"
            >
              <div className="text-5xl mb-4">📸</div>
              <h3 className="text-xl font-semibold mb-3">Real Photos</h3>
              <p className="text-[#B5B5C0]">
                Browse actual photos of salons, their work and interiors. See
                exactly what to expect before you visit.
              </p>
            </div>

            <div
              className="p-8 rounded-2xl bg-gradient-to-br from-[#EF4444]/10 to-transparent border border-[#EF4444]/20"
              data-aos="flip-left"
              data-aos-delay="500"
            >
              <div className="text-5xl mb-4">🔔</div>
              <h3 className="text-xl font-semibold mb-3">
                Reminders & Updates
              </h3>
              <p className="text-[#B5B5C0]">
                Get timely notifications about your appointments, special offers
                and new salons in your area.
              </p>
            </div>
          </div>
        </div>

        {/* ================= HOW IT WORKS ================= */}
        <div>
          <h2
            className="text-3xl font-bold text-center mb-4"
            data-aos="fade-up"
          >
            How Cutivo Works
          </h2>
          <p
            className="text-center text-[#B5B5C0] mb-16 max-w-2xl mx-auto"
            data-aos="fade-up"
          >
            Booking your perfect haircut is just three simple steps away
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center space-y-4" data-aos="zoom-in">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] flex items-center justify-center text-3xl font-bold mx-auto">
                1
              </div>
              <h3 className="text-xl font-semibold">Search & Discover</h3>
              <p className="text-[#B5B5C0]">
                Enter your location and browse verified salons. Filter by
                services, ratings, price and distance to find your perfect
                match.
              </p>
            </div>

            <div
              className="text-center space-y-4"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#EC4899] to-[#F59E0B] flex items-center justify-center text-3xl font-bold mx-auto">
                2
              </div>
              <h3 className="text-xl font-semibold">Choose & Book</h3>
              <p className="text-[#B5B5C0]">
                Select your preferred services, pick a convenient time slot and
                confirm your booking instantly with just a few taps.
              </p>
            </div>

            <div
              className="text-center space-y-4"
              data-aos="zoom-in"
              data-aos-delay="300"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#10B981] flex items-center justify-center text-3xl font-bold mx-auto">
                3
              </div>
              <h3 className="text-xl font-semibold">Visit & Enjoy</h3>
              <p className="text-[#B5B5C0]">
                Show up at your scheduled time and enjoy your grooming
                experience. Rate and review afterwards to help others.
              </p>
            </div>
          </div>
        </div>

        {/* ================= TESTIMONIALS ================= */}
        <div>
          <h2
            className="text-3xl font-bold text-center mb-12"
            data-aos="fade-up"
          >
            What Our Users Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div
              className="p-8 rounded-2xl bg-[#141417] border border-[#8B5CF6]/20"
              data-aos="fade-up"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="text-2xl">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="text-[#B5B5C0] mb-6 italic">
                "Finally found a platform where I can see real reviews and book
                without calling. The photos helped me choose the right salon!"
              </p>
              <div>
                <p className="font-semibold">Priya Sharma</p>
                <p className="text-sm text-[#8A8A95]">Mumbai</p>
              </div>
            </div>

            <div
              className="p-8 rounded-2xl bg-[#141417] border border-[#EC4899]/20"
              data-aos="fade-up"
              data-aos-delay="150"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="text-2xl">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="text-[#B5B5C0] mb-6 italic">
                "As a salon owner, Cutivo has helped me reach more customers.
                The booking system is smooth and my calendar stays organized."
              </p>
              <div>
                <p className="font-semibold">Rajesh Kumar</p>
                <p className="text-sm text-[#8A8A95]">Salon Owner, Delhi</p>
              </div>
            </div>

            <div
              className="p-8 rounded-2xl bg-[#141417] border border-[#10B981]/20"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="text-2xl">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="text-[#B5B5C0] mb-6 italic">
                "Love how I can compare prices and services before booking. No
                more surprises at the counter. Highly recommend!"
              </p>
              <div>
                <p className="font-semibold">Amit Verma</p>
                <p className="text-sm text-[#8A8A95]">Bangalore</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= OUR STORY ================= */}
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div data-aos="fade-right" className="space-y-6">
            <h2 className="text-3xl font-semibold">Our Story</h2>
            <p className="text-[#B5B5C0] leading-relaxed">
              Cutivo was born from a simple frustration: finding a reliable hair
              salon shouldn't be difficult. After countless disappointing
              experiences and wasted hours, we realized the grooming industry
              needed a digital transformation.
            </p>
            <p className="text-[#B5B5C0] leading-relaxed">
              We spoke to hundreds of customers and salon owners to understand
              their challenges. The result? A platform that bridges the gap
              between skilled professionals and people who value quality
              grooming.
            </p>
            <p className="text-[#B5B5C0] leading-relaxed">
              Today, Cutivo is helping thousands discover great salons and
              enabling local businesses to thrive in the digital age.
            </p>
          </div>

          <div data-aos="fade-left">
            <img
              src="https://images.unsplash.com/photo-1562322140-8baeececf3df"
              alt="Team Discussion"
              className="rounded-3xl shadow-2xl"
            />
          </div>
        </div>

        {/* ================= STATS ================= */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          data-aos="fade-up"
        >
          <div>
            <div className="text-4xl md:text-5xl font-bold text-[#8B5CF6] mb-2">
              500+
            </div>
            <p className="text-[#B5B5C0]">Verified Salons</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-[#EC4899] mb-2">
              10K+
            </div>
            <p className="text-[#B5B5C0]">Happy Customers</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-[#10B981] mb-2">
              25K+
            </div>
            <p className="text-[#B5B5C0]">Bookings Completed</p>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-[#F59E0B] mb-2">
              4.8
            </div>
            <p className="text-[#B5B5C0]">Average Rating</p>
          </div>
        </div>

        {/* ================= CTA SECTION ================= */}
        <div
          className="bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] rounded-3xl p-12 text-center"
          data-aos="zoom-in"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Grooming Experience?
          </h2>

          <p className="text-xl mb-8 opacity-90">
            Join thousands who trust Cutivo for their salon needs
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* CUSTOMER */}
            <button
              onClick={() => {
                navigate("/salon");
                window.scrollTo(0, 0);
              }}
              className="
        px-8 py-4 bg-white text-[#8B5CF6]
        rounded-full font-semibold
        hover:bg-gray-100 transition-colors
        text-center
      "
            >
              Find Your Salon
            </button>

            {/* SALON OWNER */}
            <Link
              to="/partner/register"
              className="
        px-8 py-4 bg-transparent border-2 border-white
        rounded-full font-semibold
        hover:bg-white/10 transition-colors
        text-center
      "
            >
              List Your Salon
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
