// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";

// ✅ Pages
import Home from "./pages/Home";
import BillingPOS from "./pages/BillingPOS";

// ✅ Auth Pages
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import OtpVerification from "./pages/auth/OtpVerification";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* 🏠 Home Page */}
          <Route path="/" element={<Home />} />

          {/* 💼 Billing POS Page */}
          <Route path="/billing-pos" element={<BillingPOS />} />

          {/* 🔐 Auth Pages */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/otp" element={<OtpVerification />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
