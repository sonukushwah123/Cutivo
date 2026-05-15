import { useEffect, useState } from "react";
import Logo from "../assets/img/logo.png";

export default function SplashScreen({ onFinish }) {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHide(true);
      onFinish && onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center
      bg-gradient-to-br from-[#0A0A0F] via-[#1A0B2E] to-[#0E0E10]
      transition-all duration-1000
      ${
        hide
          ? "opacity-0 scale-105 pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Animated gradient orbs */}
      <div className="absolute w-[500px] h-[500px] bg-[#8B5CF6]/40 blur-[150px] rounded-full animate-pulse-slow" />
      <div className="absolute w-[400px] h-[400px] bg-[#EC4899]/35 blur-[130px] rounded-full animate-pulse-slow-delayed" />
      <div className="absolute w-[300px] h-[300px] bg-[#F472B6]/20 blur-[100px] rounded-full animate-float" />

      {/* Sparkle effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[20%] left-[15%] w-1 h-1 bg-white rounded-full animate-sparkle" />
        <div className="absolute top-[60%] right-[20%] w-1.5 h-1.5 bg-[#F472B6] rounded-full animate-sparkle-delayed" />
        <div className="absolute bottom-[30%] left-[25%] w-1 h-1 bg-[#8B5CF6] rounded-full animate-sparkle-slow" />
      </div>

      {/* Content */}
      <div className="relative flex flex-col items-center">
        {/* Decorative ring around logo */}
        <div className="absolute w-64 h-64 rounded-full border border-[#8B5CF6]/20 animate-ping-slow" />
        <div className="absolute w-56 h-56 rounded-full border-2 border-[#EC4899]/10 animate-spin-very-slow" />

        {/* Logo */}
        <div className="relative mb-12 animate-logo-entrance">
          <img
            src={Logo}
            alt="Cutivo"
            className="w-48 sm:w-56 drop-shadow-2xl relative z-10"
          />
          {/* Logo glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/50 to-[#EC4899]/50 blur-xl rounded-full scale-110 animate-pulse" />
        </div>

        {/* Modern loader */}
        <div className="relative w-16 h-16 mb-8">
          {/* Outer rotating ring */}
          <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-[#EC4899] border-r-[#F472B6] animate-spin" />
          {/* Inner rotating ring */}
          <div className="absolute inset-2 rounded-full border-[3px] border-transparent border-b-[#8B5CF6] border-l-[#A78BFA] animate-spin-reverse" />
          {/* Center dot */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] rounded-full animate-pulse" />
          </div>
        </div>

        {/* Text with gradient */}
        <div className="text-center space-y-2 animate-fade-in-up">
          <p className="text-base font-light bg-gradient-to-r from-[#F472B6] via-[#A78BFA] to-[#8B5CF6] bg-clip-text text-transparent">
            Booking salons made easy
          </p>
          <div className="flex items-center justify-center gap-1">
            <div className="w-1 h-1 bg-[#8B5CF6] rounded-full animate-bounce" />
            <div className="w-1 h-1 bg-[#A78BFA] rounded-full animate-bounce delay-100" />
            <div className="w-1 h-1 bg-[#EC4899] rounded-full animate-bounce delay-200" />
          </div>
        </div>

        {/* Bottom decorative line */}
        <div className="absolute -bottom-20 w-32 h-[1px] bg-gradient-to-r from-transparent via-[#8B5CF6]/50 to-transparent" />
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes logo-entrance {
          0% {
            opacity: 0;
            transform: scale(0.5) rotate(-10deg);
          }
          60% {
            transform: scale(1.1) rotate(5deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.05);
          }
        }
        @keyframes pulse-slow-delayed {
          0%,
          100% {
            opacity: 0.25;
            transform: scale(1);
          }
          50% {
            opacity: 0.45;
            transform: scale(1.08);
          }
        }
        @keyframes float {
          0%,
          100% {
            transform: translate(0, 0);
          }
          33% {
            transform: translate(20px, -20px);
          }
          66% {
            transform: translate(-20px, 20px);
          }
        }
        @keyframes sparkle {
          0%,
          100% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 1;
            transform: scale(1.5);
          }
        }
        @keyframes sparkle-delayed {
          0%,
          100% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 1;
            transform: scale(2);
          }
        }
        @keyframes sparkle-slow {
          0%,
          100% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 0.8;
            transform: scale(1);
          }
        }
        @keyframes ping-slow {
          0% {
            opacity: 0.8;
            transform: scale(0.8);
          }
          100% {
            opacity: 0;
            transform: scale(1.3);
          }
        }
        @keyframes spin-very-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes spin-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-logo-entrance {
          animation: logo-entrance 1.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .animate-pulse-slow-delayed {
          animation: pulse-slow-delayed 5s ease-in-out infinite;
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-sparkle {
          animation: sparkle 2s ease-in-out infinite;
        }
        .animate-sparkle-delayed {
          animation: sparkle-delayed 3s ease-in-out infinite 0.5s;
        }
        .animate-sparkle-slow {
          animation: sparkle-slow 4s ease-in-out infinite 1s;
        }
        .animate-ping-slow {
          animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-spin-very-slow {
          animation: spin-very-slow 20s linear infinite;
        }
        .animate-spin-reverse {
          animation: spin-reverse 3s linear infinite;
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out 0.5s both;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </div>
  );
}
