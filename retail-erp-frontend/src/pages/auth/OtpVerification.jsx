import { useState } from "react";
import { Eye, EyeOff, CheckCircle, XCircle, Smartphone, Lock } from "lucide-react";
import { useAuth } from "../../context/AuthContext"; // ✅ import context

export default function OtpVerification() {
  const { setAuthType } = useAuth(); // ✅ to switch to login
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [step, setStep] = useState("send"); // send → verify → reset
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordMatch, setPasswordMatch] = useState(null);

  // ✅ Step 1: Send OTP
  const handleSendOtp = () => {
    if (!mobile) return alert("⚠ Enter mobile number!");

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setStep("verify");
    alert(`✅ OTP sent to ${mobile} (Simulated OTP: ${newOtp})`);
  };

  // ✅ Step 2: Verify OTP
  const handleVerifyOtp = () => {
    if (!otp) return alert("⚠ Please enter OTP!");
    if (otp === generatedOtp) {
      alert("✅ OTP verified successfully!");
      setStep("reset");
    } else {
      alert("❌ Invalid OTP. Please try again!");
    }
  };

  // ✅ Password Validation
  const validatePassword = (password) => {
    const upperCase = /[A-Z]/.test(password);
    const specialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const minLength = password.length >= 8;

    if (!minLength) return "Password must be at least 8 characters.";
    if (!upperCase) return "Password must contain an uppercase letter.";
    if (!specialChar) return "Password must contain a special character.";
    return "";
  };

  const handleNewPasswordChange = (e) => {
    const value = e.target.value;
    setNewPassword(value);
    const error = validatePassword(value);
    setPasswordError(error);
  };

  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setConfirmPassword(value);
    if (newPassword && value) setPasswordMatch(newPassword === value);
    else setPasswordMatch(null);
  };

  // ✅ Step 3: Change Password
 const handleChangePassword = () => {
  const error = validatePassword(newPassword);
  if (error) return alert(error);
  if (newPassword !== confirmPassword)
    return alert("❌ Passwords do not match!");

  // ✅ Load users from localStorage
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // ✅ Find user by phone number (you can also match email if needed)
  const updatedUsers = users.map((u) =>
    u.phone === mobile ? { ...u, password: newPassword } : u
  );

  // ✅ Save updated user list
  localStorage.setItem("users", JSON.stringify(updatedUsers));

  // ✅ Confirm update
  alert("✅ Password changed successfully! Please sign in with your new password.");

  // ✅ Redirect back to Sign In
  setTimeout(() => setAuthType("login"), 100);
};


  return (
    <div className="w-full max-w-md text-white">
      <h2 className="text-3xl font-semibold text-center mb-6 text-orange-400">
        {step === "send"
          ? "Verify via Mobile"
          : step === "verify"
          ? "Enter OTP"
          : "Reset Password"}
      </h2>

      {/* ================= Step 1: Send OTP ================= */}
      {step === "send" && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm mb-2 text-white/80">
              Mobile Number
            </label>
            <div className="relative">
              <Smartphone className="absolute left-3 top-2.5 text-orange-400" size={20} />
              <input
                type="tel"
                placeholder="Enter mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-10 py-2 
                           focus:ring-2 focus:ring-orange-500 outline-none text-white placeholder-white/50"
              />
            </div>
          </div>
          <button
            onClick={handleSendOtp}
            className="w-full bg-orange-600 py-2 rounded-lg hover:scale-105 transition font-semibold"
          >
            Send OTP
          </button>
        </div>
      )}

      {/* ================= Step 2: Verify OTP ================= */}
      {step === "verify" && (
        <div className="space-y-6">
          <p className="text-sm text-white/70 text-center">
            OTP sent to <span className="font-semibold text-orange-400">{mobile}</span>
          </p>

          <div>
            <label className="block text-sm mb-2 text-white/80">Enter OTP</label>
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              maxLength="6"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 
                         focus:ring-2 focus:ring-orange-500 outline-none text-center text-lg tracking-widest"
            />
          </div>

          <button
            onClick={handleVerifyOtp}
            className="w-full bg-orange-600 py-2 rounded-lg hover:scale-105 transition font-semibold"
          >
            Verify OTP
          </button>

          <button
            onClick={handleSendOtp}
            className="w-full text-orange-400 font-semibold hover:underline"
          >
            Resend OTP
          </button>
        </div>
      )}

      {/* ================= Step 3: Reset Password ================= */}
      {step === "reset" && (
        <div className="space-y-5">
          {/* New Password */}
          <div>
            <label className="block text-sm mb-2 text-white/80">
              New Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 text-orange-400" size={20} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                value={newPassword}
                onChange={handleNewPasswordChange}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-10 py-2 
                           focus:ring-2 focus:ring-orange-500 outline-none text-white placeholder-white/50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-white/60 hover:text-orange-400"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {passwordError && (
              <p className="text-red-400 text-sm mt-1">{passwordError}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm mb-2 text-white/80">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 text-orange-400" size={20} />
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={handleConfirmPasswordChange}
                className={`w-full bg-white/10 rounded-lg px-10 py-2 focus:ring-2 
                ${
                  passwordMatch === false
                    ? "ring-red-500 border-red-400"
                    : "border-white/20 focus:ring-orange-500"
                } outline-none text-white placeholder-white/50`}
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-2.5 text-white/60 hover:text-orange-400"
              >
                {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {passwordMatch === false && (
              <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                <XCircle size={16} /> Passwords do not match
              </p>
            )}
            {passwordMatch === true && (
              <p className="text-green-400 text-sm mt-1 flex items-center gap-1">
                <CheckCircle size={16} /> Passwords match
              </p>
            )}
          </div>

          <button
            onClick={handleChangePassword}
            className="w-full bg-orange-600 py-2 rounded-lg hover:scale-105 transition font-semibold mt-4"
          >
            Change Password
          </button>
        </div>
      )}
    </div>
  );
}
