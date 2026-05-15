import React from "react";

export default function NoDataFound({
  animation = "fade-up", // 👈 default AOS animation
  title = "No Salons Found",
  description = "Try adjusting filters or search with a different keyword.",
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 text-center"
      data-aos={animation} // 👈 AOS HERE
      data-aos-duration="800"
      data-aos-easing="ease-out-cubic"
      data-aos-once="true"
    >
      <div
        className="w-24 h-24 rounded-full bg-[#141417]
                   flex items-center justify-center mb-6
                   border border-[#8B5CF6]/30"
        data-aos="zoom-in" // 👈 optional inner animation
        data-aos-delay="200"
      >
        <span className="text-4xl">🔍</span>
      </div>

      <h3
        className="text-xl font-semibold text-white mb-2"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        {title}
      </h3>

      <p
        className="text-sm text-[#B5B5C0] max-w-md"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        {description}
      </p>
    </div>
  );
}
