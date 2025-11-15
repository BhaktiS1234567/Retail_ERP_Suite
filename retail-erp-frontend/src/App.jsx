// src/App.jsx
import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";

// Pages
import Home from "./pages/Home";
import BillingPOS from "./pages/BillingPOS";

// Auth Pages
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import OtpVerification from "./pages/auth/OtpVerification";
import AuthModal from "./components/AuthModal"; // update path if needed

import StartNewSale from "./pages/POS-Dashboards/StartNewSale";
import { ArrowLeft } from "lucide-react";
import { useAuth } from "./context/AuthContext"; // ✅ for ProtectedRoute



// ======================================================
// 🔐 PROTECTED ROUTE — only logged users can access
// ======================================================
function ProtectedRoute({ children }) {
  const { isLoggedIn, setShowAuthModal, setAuthType } = useAuth();

  useEffect(() => {
    if (!isLoggedIn) {
      setAuthType("login");
      setShowAuthModal(true);
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return <AuthModal/>; // stay on same page
  }

  return children;
}



// ======================================================
// ⬅️ GLOBAL BACK BUTTON
// ======================================================
function BackNavigator() {
  const navigate = useNavigate();
  const location = useLocation();

  const hideOnPaths = ["/"]; // Hide on Home
  const isHidden = hideOnPaths.includes(location.pathname);

  // Swipe gesture support
  useEffect(() => {
    let startX = 0;

    const handleMouseDown = (e) => { startX = e.clientX; };
    const handleMouseUp = (e) => {
      if (e.clientX - startX > 120) navigate(-1);
    };

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [navigate]);

  if (isHidden) return null;

  return (
    <button
      onClick={() => navigate(-1)}
      className="fixed top-6 left-6 flex items-center space-x-2
                 hover:bg-white/40 text-[#ff6a00] font-semibold 
                 px-4 py-2 rounded-full transition-all duration-300 z-[9999]"
    >
      <ArrowLeft size={18} />
    </button>
  );
}



// ======================================================
// 🚏 ROUTES WRAPPER
// ======================================================
function AppRoutes() {
  return (
    <>
      <BackNavigator />

      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/billing-pos" element={<BillingPOS />} />

        {/* Auth pages */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/otp" element={<OtpVerification />} />

        {/* Protected dashboard pages */}
        <Route
          path="/pos/start-sale"
          element={
            <ProtectedRoute>
              <StartNewSale />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}



// ======================================================
// ROOT APP
// ======================================================
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}
