import { useRef } from "react";
import mobileAppMock from "../../../assets/img/mobile-mock.png";

export default function ContactForm() {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `
      perspective(1000px)
      rotateX(${-rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.05)
    `;
  };

  const handleMouseLeave = () => {
    cardRef.current.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;
  };

  return (
    <div
      className="relative w-full max-w-md"
      data-aos="fade-left"
      data-aos-delay="200"
    >
      {/* 3D Card */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="transition-transform flex items-center justify-center  duration-200 ease-out will-change-transform"
      >
        <img src={mobileAppMock} className="w-[60%] drop-shadow-2xl" alt="" />
      </div>

      {/* Glow */}
      <div className="absolute inset-0 -z-10 blur-[120px] bg-[#8B5CF6]/20" />
    </div>
  );
}
