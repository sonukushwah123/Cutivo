import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";

/* ---------------- VALIDATION SCHEMA ---------------- */
const schema = yup.object({
  identifier: yup.string().required("Email or phone is required"),
  password: yup
    .string()
    .min(6, "Minimum 6 characters")
    .required("Password is required"),
});

/* ---------------- LOCAL STORAGE HELPERS ---------------- */
const getUsers = () => JSON.parse(localStorage.getItem("users")) || [];

const setLoggedInUser = (id) => {
  localStorage.setItem("loggedInUserId", id);
};

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  /* ---------------- LOGIN HANDLER ---------------- */
const onSubmit = (data) => {
  const { identifier, password } = data;
  const users = getUsers();

  const user = users.find(
    (u) =>
      (u.email === identifier || u.phone === identifier) &&
      u.password === password
  );

  if (!user) {
    alert("Invalid email/phone or password");
    return;
  }

  // ✅ Save login
  setLoggedInUser(user.id);

  // 🔥 IMPORTANT: Notify Header
  window.dispatchEvent(new Event("authChanged"));

  // 👉 Redirect
  navigate("/");
};


  return (
    <section className="min-h-screen flex items-center justify-center bg-[#0E0E10] px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="
          w-full max-w-md
          bg-[#141417]/80 backdrop-blur
          border border-[#8B5CF6]/30
          rounded-2xl p-8
        "
      >
        {/* Heading */}
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Login to <span className="text-[#EC4899]">Cutivo</span>
        </h2>

        {/* Identifier */}
        <input
          {...register("identifier")}
          placeholder="Email or Mobile Number"
          className="auth-input"
        />
        {errors.identifier && (
          <p className="auth-error">{errors.identifier.message}</p>
        )}

        {/* Password with View + Animation */}
        <div className="relative mt-4">
          <input
            type={showPassword ? "text" : "password"}
            {...register("password")}
            placeholder="Password"
            onPaste={(e) => e.preventDefault()}
            className={`auth-input pr-12 transition-all duration-300
              ${showPassword ? "shadow-[0_0_18px_#EC4899]" : "shadow-none"}`}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="
              absolute right-3 top-1/2 -translate-y-1/2
              cursor-pointer text-lg
              text-[#EC4899] hover:scale-110 transition
            "
            title={showPassword ? "Hide Password" : "Show Password"}
          >
            {showPassword ? "🙈" : "👁"}
          </span>
        </div>
        {errors.password && (
          <p className="auth-error">{errors.password.message}</p>
        )}

        {/* Login Button */}
        <button className="auth-btn mt-6 w-full">Login</button>

        {/* Links */}
        <div className="flex justify-between mt-4 text-sm text-[#B5B5C0]">
          <Link to="/forgot-password" className="hover:text-[#EC4899]">
            Forgot Password?
          </Link>
          <Link to="/register" className="hover:text-[#EC4899]">
            Create Account
          </Link>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10"></div>
          <span className="text-xs text-[#B5B5C0]">OR</span>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>

        {/* OTP Login */}
        <Link
          to="/otp-verify"
          className="
            block text-center text-sm font-medium
            text-[#8B5CF6] hover:text-[#EC4899]
            transition
          "
        >
          Login with OTP
        </Link>
      </form>
    </section>
  );
}
