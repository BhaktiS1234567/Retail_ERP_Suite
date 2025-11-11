import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authType, setAuthType] = useState("login"); // 'login', 'signup', 'forgot', etc.

  // ✅ Load user from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser"));
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (storedUser && loggedIn) {
      setCurrentUser(storedUser);
      setIsLoggedIn(true);
    }
  }, []);

  // ✅ Validation helpers
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => /^\d{10}$/.test(phone);
  const validatePassword = (password) =>
    /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/.test(password);

  // ✅ Signup
  const signup = (userData) => {
    const { email, phone, password } = userData;

    // Validation checks
    if (!validateEmail(email)) {
      alert("⚠️ Please enter a valid email address!");
      return false;
    }
    if (!validatePhone(phone)) {
      alert("⚠️ Mobile number must be 10 digits!");
      return false;
    }
    if (!validatePassword(password)) {
      alert(
        "⚠️ Password must contain at least 8 characters, one uppercase letter, and one special character!"
      );
      return false;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.find((u) => u.email === email || u.phone === phone);

    if (exists) {
      alert("⚠️ User already exists with this email or phone!");
      return false;
    }

    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));
    alert("✅ Signup successful! You can now log in.");
    return true;
  };

  // ✅ Login
  const login = (emailOrPhone, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        (u.email === emailOrPhone || u.phone === emailOrPhone) &&
        u.password === password
    );

    if (user) {
      setCurrentUser(user);
      setIsLoggedIn(true);
      localStorage.setItem("currentUser", JSON.stringify(user));
      localStorage.setItem("isLoggedIn", "true");
      setShowAuthModal(false);
      alert(`✅ Welcome back, ${user.name || "User"}!`);
      return true;
    } else {
      alert("❌ Invalid email/phone or password!");
      return false;
    }
  };

  // ✅ Forgot Password (Request)
  const forgotPassword = (emailOrPhone) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === emailOrPhone || u.phone === emailOrPhone
    );

    if (!user) {
      alert("❌ No account found with this email or phone number!");
      return false;
    }

    // Simulate sending OTP (for now just alert it)
    const otp = Math.floor(100000 + Math.random() * 900000);
    localStorage.setItem("resetOTP", JSON.stringify({ emailOrPhone, otp }));
    alert(`📩 OTP sent successfully! (Demo OTP: ${otp})`);
    return true;
  };

  // ✅ Verify OTP & Reset Password
  const resetPassword = (emailOrPhone, otp, newPassword) => {
    const savedOTP = JSON.parse(localStorage.getItem("resetOTP"));
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (!savedOTP || savedOTP.emailOrPhone !== emailOrPhone) {
      alert("❌ Please request a new OTP!");
      return false;
    }

    if (parseInt(savedOTP.otp) !== parseInt(otp)) {
      alert("❌ Invalid OTP!");
      return false;
    }

    if (!validatePassword(newPassword)) {
      alert(
        "⚠️ Password must contain at least 8 characters, one uppercase letter, and one special character!"
      );
      return false;
    }

    // Update password in user record
    const updatedUsers = users.map((u) =>
      u.email === emailOrPhone || u.phone === emailOrPhone
        ? { ...u, password: newPassword }
        : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.removeItem("resetOTP");
    alert("✅ Password reset successful! You can now log in with your new password.");

    setAuthType("login");
    return true;
  };

  // ✅ Logout
  const logout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isLoggedIn");
    alert("✅ Logged out successfully!");
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isLoggedIn,
        login,
        signup,
        logout,
        forgotPassword,
        resetPassword,
        showAuthModal,
        setShowAuthModal,
        authType,
        setAuthType,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
