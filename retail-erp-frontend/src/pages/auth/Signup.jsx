import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { FcGoogle } from "react-icons/fc";
import { FaLinkedin, FaMicrosoft, FaEnvelope, FaLock, FaPhone, FaInfoCircle } from "react-icons/fa";

export default function Signup() {
  const { signup, setAuthType } = useAuth();
  const [form, setForm] = useState({ email: "", password: "", phone: "" });

  // Validation tooltip visibility
  const [showTooltip, setShowTooltip] = useState({
    email: false,
    phone: false,
    password: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = signup(form); // returns true or false

    // ✅ If signup successful, switch to signin form
    if (success) {
      setAuthType("login");
    }
  };

  return (
    <div className="w-[95%] max-w-lg p-6 text-white transition-all">
      {/* 🧾 Title */}
      <h2 className="text-3xl font-bold text-center text-orange-400 mb-6 flex items-center justify-center gap-2">
        <span role="img" aria-label="calendar">📅</span> Create Account
      </h2>

      {/* 📝 Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div className="relative">
          <label className="text-sm font-medium text-white/90 flex items-center justify-between">
            <span>Email <span className="text-orange-400">*</span></span>
            <FaInfoCircle
              className="text-orange-400 cursor-pointer"
              onMouseEnter={() => setShowTooltip({ ...showTooltip, email: true })}
              onMouseLeave={() => setShowTooltip({ ...showTooltip, email: false })}
            />
          </label>

          {showTooltip.email && (
            <div className="absolute right-0 mt-1 bg-black/80 text-xs p-2 rounded-lg border border-orange-500 w-[250px] z-10">
              Must be a valid email (e.g. user@example.com)
            </div>
          )}

          <div className="relative mt-1">
            <FaEnvelope className="absolute left-3 top-3.5 text-white/60" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full pl-10 p-3 rounded-lg bg-white/10 border border-white/30 placeholder-white/50 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
        </div>

        {/* Phone */}
        <div className="relative">
          <label className="text-sm font-medium text-white/90 flex items-center justify-between">
            <span>Phone Number <span className="text-orange-400">*</span></span>
            <FaInfoCircle
              className="text-orange-400 cursor-pointer"
              onMouseEnter={() => setShowTooltip({ ...showTooltip, phone: true })}
              onMouseLeave={() => setShowTooltip({ ...showTooltip, phone: false })}
            />
          </label>

          {showTooltip.phone && (
            <div className="absolute right-0 mt-1 bg-black/80 text-xs p-2 rounded-lg border border-orange-500 w-[250px] z-10">
              Must contain exactly 10 digits (numbers only)
            </div>
          )}

          <div className="relative mt-1">
            <FaPhone className="absolute left-3 top-3.5 text-white/60" />
            <input
              type="text"
              placeholder="Enter 10-digit mobile number"
              className="w-full pl-10 p-3 rounded-lg bg-white/10 border border-white/30 placeholder-white/50 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />
          </div>
        </div>

        {/* Password */}
        <div className="relative">
          <label className="text-sm font-medium text-white/90 flex items-center justify-between">
            <span>Password <span className="text-orange-400">*</span></span>
            <FaInfoCircle
              className="text-orange-400 cursor-pointer"
              onMouseEnter={() => setShowTooltip({ ...showTooltip, password: true })}
              onMouseLeave={() => setShowTooltip({ ...showTooltip, password: false })}
            />
          </label>

          {showTooltip.password && (
            <div className="absolute right-0 mt-1 bg-black/80 text-xs p-2 rounded-lg border border-orange-500 w-[280px] z-10">
              Must have at least 8 characters, one uppercase letter, and one special character
            </div>
          )}

          <div className="relative mt-1">
            <FaLock className="absolute left-3 top-3.5 text-white/60" />
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full pl-10 p-3 rounded-lg bg-white/10 border border-white/30 placeholder-white/50 focus:ring-2 focus:ring-orange-400 focus:outline-none"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
        </div>

        {/* Terms */}
        <div className="flex items-start gap-2 text-sm mt-3 text-white/80">
          <input type="checkbox" required className="mt-1 accent-orange-500" />
          <p>
            I agree to the{" "}
            <a href="#" className="text-orange-400 hover:underline font-medium">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-orange-400 hover:underline font-medium">
              Privacy Policy
            </a>.
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition shadow-lg"
        >
          SIGN UP FOR FREE
        </button>
      </form>

      {/* 🌐 Social Signup */}
      <div className="text-center mt-6 text-sm text-white/80">
        <p>or sign up using</p>
        <div className="flex justify-center gap-6 mt-3">
          <FcGoogle size={28} className="cursor-pointer" />
          <FaLinkedin size={26} className="text-blue-400 cursor-pointer" />
          <FaMicrosoft size={26} className="text-green-400 cursor-pointer" />
        </div>
      </div>

      {/* 🔸 Footer */}
      <p className="text-center mt-6 text-sm text-white/80">
        Already have an account?{" "}
        <button
          onClick={() => setAuthType("login")}
          className="text-orange-400 font-medium hover:underline"
        >
          Sign in
        </button>
      </p>
    </div>
  );
}
