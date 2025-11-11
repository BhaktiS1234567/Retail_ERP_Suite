import { useAuth } from "../context/AuthContext";
import Signup from "../pages/auth/Signup";
import Login from "../pages/auth/Login";
import ForgotPassword from "../pages/auth/ForgotPassword";
import OtpVerification from "../pages/auth/OtpVerification";

export default function AuthModal() {
  const { showAuthModal, setShowAuthModal, authType } = useAuth();

  if (!showAuthModal) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 animate-fadeIn">
      <div
        className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl
                   shadow-2xl w-[35%] max-w-2xl h-[610px] py-8 px-10 text-white
                   flex items-center justify-center transition-all duration-300"
      >
        {/* ✖ Close Button */}
        <button
          onClick={() => setShowAuthModal(false)}
          className="absolute top-4 right-5 text-white/80 hover:text-orange-400 text-3xl font-bold"
        >
          ✕
        </button>

        {/* ✅ Form Content */}
        <div className="w-full max-w-md">
          {authType === "signup" ? (
            <Signup />
          ) : authType === "forgot" ? (
            <ForgotPassword />
          ) : authType === "otp" ? (
            <OtpVerification />
          ) : (
            <Login />
          )}
        </div>
      </div>
    </div>
  );
}
