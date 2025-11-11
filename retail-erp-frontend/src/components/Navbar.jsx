import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import icon3 from "../assets/icon3.png"; // ✅ imported your icon

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { setShowAuthModal, setAuthType, isLoggedIn, currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleEnter = (menu) => setOpenDropdown(menu);
  const handleLeave = () => setOpenDropdown(null);

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="bg-white/70 backdrop-blur-lg shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/5968/5968705.png"
            alt="logo"
            className="w-8 h-8"
          />
          <span className="text-2xl font-extrabold text-gray-800">
            Retail ERP Suite
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium relative">
          {/* =================== Modules Dropdown =================== */}
          <div
            className="relative"
            onMouseEnter={() => handleEnter("modules")}
            onMouseLeave={handleLeave}
          >
            <button className="text-gray-800 hover:text-[#ff6a00] transition flex items-center gap-1">
              Modules
              <svg
                className="w-3 h-3 mt-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {openDropdown === "modules" && (
              <div
                className="absolute left-0 mt-2 w-72 bg-white/90 backdrop-blur-md shadow-lg rounded-xl z-50 border border-gray-100"
                onMouseEnter={() => handleEnter("modules")}
                onMouseLeave={handleLeave}
              >
                <ul className="p-4 space-y-2 text-gray-800 text-sm">
                  <li><a href="#" className="hover:text-[#ff6a00]">Inventory Management</a></li>
                  <li>
                    <button
                      onClick={() => navigate("/billing-pos")}
                      className="hover:text-[#ff6a00] w-full text-left"
                    >
                      Billing & POS
                    </button>
                  </li>
                  <li><a href="#" className="hover:text-[#ff6a00]">Customer Management (CRM)</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">Purchase Management</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">Sales & Order Management</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">Accounting & Finance</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">HR Management</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">Supply Chain & Logistics</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">Analytics & Reports</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">E-commerce Integration</a></li>
                </ul>
              </div>
            )}
          </div>

          {/* =================== Pricing Dropdown =================== */}
          <div
            className="relative"
            onMouseEnter={() => handleEnter("pricing")}
            onMouseLeave={handleLeave}
          >
            <button className="text-gray-800 hover:text-[#ff6a00] transition flex items-center gap-1">
              Pricing
              <svg
                className="w-3 h-3 mt-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {openDropdown === "pricing" && (
              <div
                className="absolute left-0 mt-2 w-48 bg-white/90 backdrop-blur-md shadow-lg rounded-xl z-50 border border-gray-100"
                onMouseEnter={() => handleEnter("pricing")}
                onMouseLeave={handleLeave}
              >
                <ul className="p-4 space-y-2 text-gray-800 text-sm">
                  <li><a href="#" className="hover:text-[#ff6a00]">Free Trial</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">Starter Plan</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">Business Plan</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">Enterprise Plan</a></li>
                </ul>
              </div>
            )}
          </div>

          {/* =================== Resources Dropdown =================== */}
          <div
            className="relative"
            onMouseEnter={() => handleEnter("resources")}
            onMouseLeave={handleLeave}
          >
            <button className="text-gray-800 hover:text-[#ff6a00] transition flex items-center gap-1">
              Resources
              <svg
                className="w-3 h-3 mt-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {openDropdown === "resources" && (
              <div
                className="absolute left-0 mt-2 w-56 bg-white/90 backdrop-blur-md shadow-lg rounded-xl z-50 border border-gray-100"
                onMouseEnter={() => handleEnter("resources")}
                onMouseLeave={handleLeave}
              >
                <ul className="p-4 space-y-2 text-gray-800 text-sm">
                  <li><a href="#" className="hover:text-[#ff6a00]">Documentation</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">Tutorials</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">FAQ</a></li>
                  <li><a href="#" className="hover:text-[#ff6a00]">Case Studies</a></li>
                </ul>
              </div>
            )}
          </div>

          {/* About */}
          <a href="#" className="text-gray-800 hover:text-[#ff6a00] transition">
            About
          </a>
        </nav>




        {/* Buttons */}
        <div className="space-x-3 flex items-center relative">
          {!isLoggedIn ? (
            <>
              <button
                onClick={() => {
                  setAuthType("login");
                  setShowAuthModal(true);
                }}
                className="text-sm font-medium text-gray-700 hover:text-[#ff6a00] transition"
              >
                Sign In
              </button>

              <button
                onClick={() => {
                  setAuthType("signup");
                  setShowAuthModal(true);
                }}
                className="border border-transparent text-white bg-[#06acb5] hover:bg-[#ff6a00] font-extrabold px-5 py-2 rounded-full text-sm transition shadow-md"
              >
                Get Started
              </button>
            </>
          ) : (
            <div
              className="relative"
              onMouseEnter={() => setShowUserMenu(true)}
              onMouseLeave={() => setShowUserMenu(false)}
            >
              {/* ✅ User Icon */}
              <img
                src={icon3}
                alt="User Icon"
                className="w-10 h-10 rounded-full cursor-pointer border-2 border-[#ffffff] hover:border-[#ff6a00] transition-all"
              />

              {/* ✅ Dropdown */}
              {showUserMenu && (
                <div className="absolute right-0 mt-3 w-52 bg-white/30 backdrop-blur-xl shadow-2xl border border-white/20 rounded-2xl py-3 text-sm z-50 animate-fadeIn">
                  <div className="px-4 pb-2 border-b border-gray-100 text-gray-700">
                    <p className="font-extrabold text-centre">Welcome</p>
                    <p className="text-[#ff6a00] font-medium">
                      {currentUser?.name || currentUser?.email?.split("@")[0] || "User"}
                    </p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-centre font-extrabold px-4 py-2 text-orange-600 hover:bg-red-50 transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
