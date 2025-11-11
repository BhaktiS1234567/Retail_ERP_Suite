import { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function ForgotPassword() {
  const { setAuthType } = useAuth();

  const [form, setForm] = useState({
    email: "",
    lastPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleVerifyPassword = (e) => {
    e.preventDefault();

    if (!form.email || !form.lastPassword) {
      alert("⚠ Please fill all fields!");
      return;
    }

    // Simulated check (replace with backend logic)
    if (form.lastPassword === "password123") {
      alert("✅ Password verified successfully!");
    } else {
      alert("❌ Password not matched. Redirecting to OTP verification...");
      setAuthType("otp");
    }
  };

  return (
    <div className="w-full max-w-md text-white">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">🔒</div>
        <h2 className="text-2xl font-bold text-orange-400">Forgot Password</h2>
        <p className="text-sm text-white/80 mt-2">
          Enter your last password or continue with OTP verification to reset your password.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleVerifyPassword} className="space-y-5">
        {/* Registered Email */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-1">
            Registered Email
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-2.5 text-orange-400" size={18} />
            <input
              type="email"
              placeholder="Enter your registered email"
              className="w-full pl-10 pr-3 py-2 rounded-lg bg-white/10 border border-white/20 
                         placeholder-white/60 text-white focus:ring-2 focus:ring-orange-400 outline-none"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
        </div>

        {/* Last Password */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-1">
            Last Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-2.5 text-orange-400" size={18} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter last password"
              className="w-full pl-10 pr-10 py-2 rounded-lg bg-white/10 border border-white/20 
                         placeholder-white/60 text-white focus:ring-2 focus:ring-orange-400 outline-none"
              value={form.lastPassword}
              onChange={(e) => setForm({ ...form, lastPassword: e.target.value })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2.5 text-white/60 hover:text-orange-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Verify Password Button */}
        <button
          type="submit"
          className="w-full bg-orange-600 text-white py-2.5 rounded-lg font-semibold 
                     hover:bg-orange-700 transition-all"
        >
          Verify Password
        </button>

        {/* OTP Link */}
        <p className="text-center text-sm text-white/80">
          or{" "}
          <button
            type="button"
            onClick={() => setAuthType("otp")}
            className="text-orange-400 font-medium hover:underline"
          >
            Continue with OTP Verification
          </button>
        </p>

        {/* Back to Sign In */}
        <div className="text-center mt-2">
          
        </div>
      </form>
    </div>
  );
}
