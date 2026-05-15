import { useParams, Link } from "react-router-dom";

const BLOG_CONTENT = {
  "haircut-trends-2026": {
    title: "Top Haircut Trends You Must Try in 2026",
    category: "Trends",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e",
    author: "Cutivo Team",
    date: "Jan 10, 2026",
    readTime: "6 min read",
    content: `
2026 is all about confidence, texture and personalization.

### 🔹 1. Textured Crop
This style works great for all face shapes and adds volume naturally.

### 🔹 2. Modern Fade
Low fades and skin fades are still trending with sharper outlines.

### 🔹 3. Natural Styling
Men and women both are moving towards minimal styling and clean looks.

### 🔹 4. Personal Grooming
Customized cuts based on hair type and lifestyle are in demand.

Booking your haircut online ensures zero waiting and best offers.
    `,
  },
};

export default function BlogDetail() {
  const { slug } = useParams();
  const blog = BLOG_CONTENT[slug];

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#0E0E10] text-white flex items-center justify-center">
        Blog not found
      </div>
    );
  }

  return (
    <section className="bg-[#0E0E10] text-[#F5F5F7] pt-28 pb-24 px-4">
      <div className="max-w-3xl mx-auto space-y-10">
        {/* Header */}
        <div data-aos="fade-up">
          <span className="text-sm text-[#EC4899]">{blog.category}</span>
          <h1 className="text-3xl sm:text-4xl font-bold mt-3">{blog.title}</h1>

          <div className="flex gap-4 text-sm text-[#8A8A95] mt-4">
            <span>{blog.author}</span>
            <span>{blog.date}</span>
            <span>{blog.readTime}</span>
          </div>
        </div>

        {/* Image */}
        <img
          src={blog.image}
          alt={blog.title}
          data-aos="zoom-in"
          className="w-full h-72 object-cover rounded-2xl"
        />

        {/* Content */}
        <article
          data-aos="fade-up"
          className="prose prose-invert max-w-none leading-relaxed"
        >
          {blog.content.split("\n").map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </article>

        {/* CTA */}
        <div data-aos="fade-up" className="pt-10 border-t border-white/10">
          <h3 className="text-xl font-semibold mb-4">
            Ready to try these trends?
          </h3>

          <div className="flex gap-4">
            <Link
              to="/salon"
              className="px-6 py-3 rounded-xl bg-gradient-to-r
                         from-[#6D3AFF] to-[#EC4899] text-white"
            >
              Explore Salons
            </Link>

            <Link
              to="/blog"
              className="px-6 py-3 rounded-xl border border-[#8B5CF6]/40"
            >
              Back to Blog
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
