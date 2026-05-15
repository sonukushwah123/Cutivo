import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

/* ===== LocalStorage Helpers ===== */
const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];
const saveUsers = (users) =>
  localStorage.setItem("users", JSON.stringify(users));
const generateUserId = () => "USR_" + Date.now();
/* ================================= */

export default function Register() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const phone = watch("phone");
  const password = watch("password");

  const [otpSent, setOtpSent] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [otp, setOtp] = useState(Array(6).fill(""));

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const otpRef = useRef([]);

  /* ===== PASSWORD REGEX ===== */
  const passwordRules =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  /* ===== SEND OTP ===== */
  const sendOtp = () => {
    if (!phone) return alert("Enter mobile number");
    console.log("SEND OTP TO:", phone);
    setOtp(Array(6).fill(""));
    setOtpSent(true);
    setPhoneVerified(false);
    setTimeout(() => otpRef.current[0]?.focus(), 100);
  };

  /* ===== VERIFY OTP ===== */
  const verifyOtp = () => {
    const code = otp.join("");
    if (code.length !== 6) return alert("Invalid OTP");
    setPhoneVerified(true);
  };

  /* ===== OTP HANDLERS ===== */
  const handleOtpChange = (e, index) => {
    const value = e.target.value.replace(/\D/g, "");
    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (index < 5) otpRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);
      if (index > 0) otpRef.current[index - 1]?.focus();
    }
  };

  /* ===== SUBMIT ===== */
  const onSubmit = (data) => {
    if (!phoneVerified) return alert("Verify mobile number");

    const users = getUsers();
    if (users.find((u) => u.email === data.email || u.phone === data.phone)) {
      return alert("Account already exists");
    }

    saveUsers([
      ...users,
      { id: generateUserId(), ...data, createdAt: new Date().toISOString() },
    ]);

    navigate("/login");
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#0E0E10] px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-[#141417]/80 border border-[#8B5CF6]/30
                   rounded-2xl p-8 space-y-4"
      >
        <h2 className="text-xl font-bold text-white text-center">
          Create Account
        </h2>

        <input
          {...register("name")}
          placeholder="Full Name"
          className="auth-input"
        />

        <input
          {...register("email")}
          placeholder="Email"
          className="auth-input"
        />

        {/* PHONE */}
        <div className="relative">
          <input
            {...register("phone")}
            placeholder="Mobile Number"
            className="auth-input pr-28"
          />
          {!phoneVerified && (
            <button
              type="button"
              onClick={sendOtp}
              className="absolute right-2 top-1/2 -translate-y-1/2
                         text-xs px-3 py-1 rounded-md
                         bg-gradient-to-r from-[#6D3AFF] to-[#EC4899] text-white"
            >
              {otpSent ? "Resend OTP" : "Send OTP"}
            </button>
          )}
        </div>

        {/* OTP */}
        {!phoneVerified && otpSent && (
          <>
            <div className="flex justify-center gap-2">
              {otp.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => (otpRef.current[i] = el)}
                  maxLength={1}
                  value={d}
                  onChange={(e) => handleOtpChange(e, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  className="w-9 h-9 text-center rounded-md bg-[#0E0E10]
                             border border-[#8B5CF6]/40 text-white"
                />
              ))}
            </div>
            <button
              type="button"
              onClick={verifyOtp}
              className="text-xs text-green-400 w-full"
            >
              Verify OTP
            </button>
          </>
        )}

        {phoneVerified && (
          <p className="text-xs text-green-400 text-center">
            ✓ Mobile number verified
          </p>
        )}

        {/* PASSWORD */}
        <div className="relative group">
          <input
            type={showPassword ? "text" : "password"}
            {...register("password", {
              required: "Password required",
              pattern: {
                value: passwordRules,
                message:
                  "8+ chars, uppercase, lowercase, number & special char",
              },
            })}
            placeholder="Password"
            onPaste={(e) => e.preventDefault()}
            className={`auth-input pr-12 transition-all
              ${showPassword ? "shadow-[0_0_15px_#EC4899]" : ""}`}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2
                       cursor-pointer text-sm text-pink-400"
          >
            {showPassword ? "🙈" : "👁"}
          </span>
        </div>
        {errors.password && (
          <p className="text-xs text-red-400">{errors.password.message}</p>
        )}

        {/* CONFIRM PASSWORD */}
        <div className="relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            {...register("confirmPassword", {
              validate: (v) => v === password || "Passwords do not match",
            })}
            placeholder="Confirm Password"
            onPaste={(e) => e.preventDefault()}
            className="auth-input pr-12"
          />
          <span
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2
                       cursor-pointer text-sm text-pink-400"
          >
            {showConfirmPassword ? "🙈" : "👁"}
          </span>
        </div>
        {errors.confirmPassword && (
          <p className="text-xs text-red-400">
            {errors.confirmPassword.message}
          </p>
        )}

        <button
          disabled={!phoneVerified}
          className={`auth-btn ${
            !phoneVerified ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          Create Account
        </button>

        {/* LOGIN REDIRECT */}
        <div className="text-center pt-3">
          <p className="text-xs text-[#B5B5C0]">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-[#EC4899] cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>
        </div>
      </form>
    </section>
  );
}
