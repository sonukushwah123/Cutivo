import { useState } from "react";

export default function OtpVerify() {
  const [otp, setOtp] = useState(Array(6).fill(""));

  const handleChange = (value, i) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[i] = value;
    setOtp(newOtp);
  };

  const verifyOtp = () => {
    console.log("OTP:", otp.join(""));
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#0E0E10]">
      <div className="bg-[#141417]/80 border border-[#8B5CF6]/30
                      rounded-2xl p-8 text-center">
        <h2 className="text-xl font-bold text-white mb-4">
          Verify OTP
        </h2>

        <div className="flex gap-3 justify-center mb-6">
          {otp.map((v, i) => (
            <input
              key={i}
              value={v}
              onChange={(e) => handleChange(e.target.value, i)}
              maxLength={1}
              className="w-12 h-12 text-center rounded-lg bg-[#0E0E10]
                         border border-[#8B5CF6]/40 text-white text-lg"
            />
          ))}
        </div>

        <button onClick={verifyOtp} className="auth-btn">
          Verify & Continue
        </button>
      </div>
    </section>
  );
}
