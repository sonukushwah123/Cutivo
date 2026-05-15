import { useEffect, useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Header from "./partials/Header";
import AOS from "aos";
import Home from "./pages/home/Home";
import Footer from "./partials/Footer";
import GlobalTooltip from "./utility/GlobalTooltip";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import OtpVerify from "./pages/Auth/OtpVerify";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import SplashScreen from "./utility/SplashScreen";
import ProtectedRoute from "./components/ProtectedRoute";
import UserProfile from "./pages/profile/UserProfile";
import EditProfile from "./pages/profile/EditProfile";
import Salons from "./pages/salons/Salons";
import BottomNav from "./partials/BottomNav";
import Features from "./pages/feature/Features";
import AboutUs from "./pages/AboutUs/AboutUs";
import SalonDetail from "./pages/salonDetails/SalonDetail";
import Booking from "./pages/bookings/Booking";
import VendorSignup from "./vendor/auth/signup";
import NotFound from "./utility/NotFound";
import Blog from "./pages/blog/Blog";
import BlogDetail from "./pages/blog/BlogDetail";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
    });
  }, []);
  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }
  return (
    <>
      <GlobalTooltip />
      <Header />
      <div className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/otp-verify" element={<OtpVerify />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <UserProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-profile"
            element={
              <ProtectedRoute>
                <EditProfile />
              </ProtectedRoute>
            }
          />

          <Route path="/salon" element={<Salons />} />
          <Route path="/salon/:slug" element={<SalonDetail />} />
          <Route path="/feature" element={<Features />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/booking/:slug" element={<Booking />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />

          {/* Vendor */}

          <Route path="/vendor-signup" element={<VendorSignup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      <BottomNav />
    </>
  );
}

export default App;
