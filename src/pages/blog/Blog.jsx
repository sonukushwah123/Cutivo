import { Link } from "react-router-dom";

const BLOGS = [
  {
    id: 1,
    title: "Top Haircut Trends You Must Try in 2026",
    slug: "haircut-trends-2026",
    category: "Trends",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e",
    excerpt:
      "From textured fades to modern undercuts, explore the most popular haircut trends this year.",
    author: "Cutivo Team",
    date: "Jan 10, 2026",
    readTime: "6 min read",
  },
  {
    id: 2,
    title: "How to Choose the Right Salon Near You",
    slug: "choose-right-salon",
    category: "Guide",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702",
    excerpt:
      "Ratings, hygiene, services and pricing — learn how to pick the best salon for your needs.",
    author: "Rahul Sharma",
    date: "Jan 05, 2026",
    readTime: "5 min read",
  },
  {
    id: 3,
    title: "Benefits of Booking Salons Online",
    slug: "benefits-online-booking",
    category: "Tips",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    excerpt:
      "Save time, get offers and avoid waiting — here’s why online booking is the future.",
    author: "Cutivo Team",
    date: "Dec 28, 2025",
    readTime: "4 min read",
  },
];

export default function Blog() {
  const featured = BLOGS[0];
  const restBlogs = BLOGS.slice(1);

  return (
    <section className="bg-[#0E0E10] text-[#F5F5F7]">
      {/* ================= HERO ================= */}
      <div className="pt-32 pb-24 text-center relative">
        <div className="absolute inset-0 -z-10">
          <div className="w-[520px] h-[320px] bg-[#8B5CF6]/20 blur-[160px] mx-auto mt-10" />
        </div>

        <h1 data-aos="fade-up" className="text-4xl sm:text-5xl font-bold">
          Cutivo <span className="text-[#EC4899]">Blog</span>
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="120"
          className="mt-6 text-base sm:text-lg text-[#B5B5C0] max-w-2xl mx-auto"
        >
          Latest salon trends, grooming tips, business guides and everything you
          need to look sharp and stay ahead.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 space-y-20 pb-24">
        {/* ================= FEATURED ================= */}
        <div
          data-aos="fade-up"
          className="grid md:grid-cols-2 gap-10 bg-[#141417]
                     border border-[#8B5CF6]/20 rounded-3xl overflow-hidden"
        >
          <img
            src={featured.image}
            alt={featured.title}
            className="h-72 md:h-full w-full object-cover"
          />

          <div className="p-8 space-y-5">
            <span className="text-xs px-3 py-1 rounded-full bg-[#8B5CF6]/20">
              Featured Article
            </span>

            <h2 className="text-2xl sm:text-3xl font-semibold">
              {featured.title}
            </h2>

            <p className="text-[#B5B5C0] text-base leading-relaxed">
              {featured.excerpt}
            </p>

            <div className="flex gap-4 text-sm text-[#8A8A95]">
              <span>{featured.author}</span>
              <span>•</span>
              <span>{featured.date}</span>
              <span>•</span>
              <span>{featured.readTime}</span>
            </div>

            <Link
              to={`/blog/${featured.slug}`}
              className="inline-block mt-3 px-6 py-3 rounded-xl
                         bg-gradient-to-r from-[#6D3AFF] to-[#EC4899]
                         text-white font-medium hover:opacity-90 transition"
            >
              Read Full Article →
            </Link>
          </div>
        </div>

        {/* ================= BLOG GRID ================= */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {restBlogs.map((blog, i) => (
            <div
              key={blog.id}
              data-aos="fade-up"
              data-aos-delay={i * 120}
              className="bg-[#141417] border border-[#8B5CF6]/20
                         rounded-2xl overflow-hidden hover:border-[#EC4899]/50"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="h-52 w-full object-cover"
              />

              <div className="p-6 space-y-4">
                <span className="text-xs text-[#EC4899] font-medium">
                  {blog.category}
                </span>

                <h3 className="text-xl font-semibold">{blog.title}</h3>

                <p className="text-[#B5B5C0] leading-relaxed">{blog.excerpt}</p>

                <div className="flex justify-between text-sm text-[#8A8A95]">
                  <span>{blog.author}</span>
                  <span>{blog.readTime}</span>
                </div>

                <Link
                  to={`/blog/${blog.slug}`}
                  className="inline-block text-sm text-[#8B5CF6]
                             hover:text-[#EC4899]"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
