import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login, setAuthType } = useAuth();
  const [form, setForm] = useState({ emailOrPhone: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    login(form.emailOrPhone, form.password);
  };

  return (
    <div className="w-full max-w-md text-white">
      {/* Header */}
      <h2 className="text-2xl font-bold text-center mb-6 text-orange-400 flex items-center justify-center gap-2">
        <span role="img" aria-label="calendar">📅</span> Welcome Back!
      </h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email or Phone */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-1">
            Email or Mobile Number
          </label>
          <input
            type="text"
            placeholder="Enter your email or number"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 
                       text-white placeholder-white/60 focus:ring-2 focus:ring-orange-400 focus:outline-none"
            onChange={(e) => setForm({ ...form, emailOrPhone: e.target.value })}
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-white/80 mb-1">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 
                       text-white placeholder-white/60 focus:ring-2 focus:ring-orange-400 focus:outline-none"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <button
            type="button"
            onClick={() => setAuthType("forgot")}
            className="text-orange-400 hover:underline text-sm"
          >
            Forgot Password?
          </button>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-all"
        >
          SIGN IN
        </button>
      </form>

      {/* Sign Up Link */}
      <p className="text-center mt-5 text-sm text-white/80">
        Don’t have an account?{" "}
        <button
          onClick={() => setAuthType("signup")}
          className="text-orange-400 font-medium hover:underline"
        >
          Sign up now
        </button>
      </p>
    </div>
  );
}
