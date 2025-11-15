import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext"; 
import AuthModal from "../components/AuthModal"; 
import icon3 from "../assets/icon3.png"; // ✅ import your icon
import { useNavigate } from "react-router-dom";


export default function BillingPOS() {
  const [showDropdown, setShowDropdown] = useState(false);

  const {
    setShowAuthModal,
    setAuthType,
    showAuthModal,
    currentUser,
    isLoggedIn,
    logout,
  } = useAuth();

  useEffect(() => {
    const scriptAOS = document.createElement("script");
    scriptAOS.src = "https://unpkg.com/aos@2.3.1/dist/aos.js";
    scriptAOS.onload = () =>
      window.AOS?.init({
        duration: 1200,
        once: false,
        mirror: true,
        offset: 120,
        easing: "ease-in-out",
      });
    document.body.appendChild(scriptAOS);
  }, []);

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="bg-orange-50 text-gray-800 font-sans">
      <link
        href="https://unpkg.com/aos@2.3.1/dist/aos.css"
        rel="stylesheet"
      />

      {/* ============ NAVBAR ============ */}
      <header className="bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          {/* ===== Logo ===== */}
          <div className="flex items-center space-x-3">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2331/2331970.png"
              alt="POS Logo"
              className="w-9 h-9"
            />
            <span className="text-2xl font-extrabold text-gray-800 tracking-tight">
              POINT OF SALE
            </span>
          </div>

          {/* ===== Navbar Links ===== */}
          <div className="flex space-x-4">
            <a href="#features" className="text-black hover:text-amber-600 transition">
              Features
            </a>
            <a href="#pricing" className="text-black hover:text-amber-600 transition">
              Pricing
            </a>
            <a href="#contact" className="text-black hover:text-amber-600 transition">
              Contact
            </a>
          </div>

          {/* ===== AUTH / USER BUTTONS ===== */}
          <div className="space-x-3 flex items-center pr-6 relative">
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
                onMouseEnter={() => setShowDropdown(true)}
                onMouseLeave={() => setShowDropdown(false)}
              >
                <img
                  src={icon3}
                  alt="User Icon"
                  className="w-10 h-10 rounded-full cursor-pointer border-2 border-[#ffffff] hover:border-[#ff6a00] transition-all"
                />

                {/* ===== Dropdown ===== */}
                {showDropdown && (
                  <div className="absolute right-0 mt-3 w-52 bg-white/30 backdrop-blur-xl shadow-2xl border border-white/20 rounded-2xl py-3 text-sm z-50 animate-fadeIn">
                    <div className="px-4 pb-2 border-b border-gray-100 text-gray-700">
                      <p className="font-extrabold">Welcome</p>
                      <p className="text-[#ff6a00] font-medium">
                        {currentUser?.name || currentUser?.email?.split("@")[0] || "User"}
                      </p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-centre font-extrabold px-4 py-2 text-red-600 hover:bg-red-50 transition"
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

      {/* ✅ Auth Modal */}
      {showAuthModal && <AuthModal />}


      {/* ============ HERO SECTION ============ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white text-amber-900">
        <div className="absolute inset-0 bg-white"></div>

        <div className="relative z-10 text-center px-6 md:px-12">
          <h1 className="text-5xl md:text-7xl font-semibold mb-6 bg-clip-text text-black">
            Smart, Fast Reliable POS Dashboard
          </h1>
          <p className="text-lg md:text-2xl text-gray-800 opacity-90 mb-10">
            Simplify billing, track inventory & boost profits — all in one intelligent platform.
          </p>
          <button className="bg-amber-600 text-white px-10 py-4 rounded-full font-semibold shadow-lg hover:bg-orange-600 hover:scale-105 transition duration-300">
            🚀 Start Free Trial
          </button>
        </div>

        <div className="absolute -top-20 -right-20 w-72 h-72 bg-amber-100 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-orange-100 rounded-full blur-3xl"></div>
      </section>

      {/* ============ FEATURES SECTION ============ */}
      <section id="features" className="py-24 bg-orange-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
              Core Features
            </span>{" "}
            of POINT OF SALE
          </h2>

          <div className="space-y-20">
            {/* 1️⃣ Start New Sale */}
<FeatureBlock
  title="💳 Start New Sale"
  description="Begin a new customer transaction and manage real-time billing easily. Optimized for fast checkouts and seamless customer experience."
  img="https://cdn-icons-png.flaticon.com/512/4315/4315609.png"
  link="/pos/start-sale"   // ✅ this matches the router path
  flip={true}
/>


            {/* 2️⃣ View Today’s Sales */}
            <FeatureBlock
              title="📊 View Today’s Sales"
              description="Check your daily transactions, totals, and performance summaries. Keep track of peak hours and monitor sales insights instantly."
              img="https://cdn-icons-png.flaticon.com/512/1998/1998769.png"
              link="/pos//today-sale"
              
            />

            {/* 3️⃣ Search Past Bills */}
            <FeatureBlock
              title="🧾 Search Past Bills"
              description="Retrieve and reprint past invoices quickly by customer or date. Manage transaction history and customer records efficiently."
              img="https://cdn-icons-png.flaticon.com/512/3652/3652262.png"
              link="/pos//past-bills"
              flip={true}
            />

            {/* 4️⃣ Quick Inventory Status */}
            <FeatureBlock
              title="📦 Quick Inventory Status"
              description="Stay updated with real-time stock levels and product availability. Automatic alerts help prevent stockouts and overstocking."
              img="https://cdn-icons-png.flaticon.com/512/4149/4149670.png"
              link="/pos//inventory-status"
            />
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="py-20 bg-white text-center">
        <h2 className="text-4xl font-bold mb-10 text-orange-700">
          Why Choose POINT OF SALE?
        </h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
          <WhyCard
            icon="fas fa-lock"
            title="Secure & Reliable"
            text="End-to-end encrypted transactions to protect your data."
          />
          <WhyCard
            icon="fas fa-cloud"
            title="Cloud Ready"
            text="Access your POS from any device, anywhere, anytime."
          />
          <WhyCard
            icon="fas fa-headset"
            title="24/7 Support"
            text="Our team is here to help your business stay on track."
          />
        </div>
      </section>

      {/* ============ DASHBOARD MOCKUPS ============ */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-yellow-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-gray-800">
            A Dashboard That Feels Alive
          </h2>
          <p className="text-gray-600 mb-10">
            Visualize everything — from daily sales to top-performing products.
          </p>
          <div className="overflow-x-auto flex space-x-8 px-4 snap-x">
            <img
              src="https://tse1.mm.bing.net/th/id/OIP.DrJyJ8G3JmR4bQVbVMPIOwHaFX?pid=Api&P=0&h=180"
              className="rounded-2xl shadow-lg w-[1000px] snap-center"
              alt="Dashboard 1"
            />
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.mI9sXA1X7B4RqMsLqS93sAHaE7?pid=Api&P=0&h=180"
              className="rounded-2xl shadow-lg w-[1000px] snap-center"
              alt="Dashboard 2"
            />
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="bg-gradient-to-r from-orange-600 to-yellow-400 text-white py-20">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-10">
            Loved by Retailers Everywhere
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Testimonial text="POINT OF SALE changed how we manage daily sales. It’s fast and reliable!" name="Riya Mehta, Fashion Store" />
            <Testimonial text="The analytics section gives me real-time insight into stock levels and performance." name="Arjun Patel, SuperMart" />
            <Testimonial text="Billing is lightning fast and customers love the smooth experience!" name="Sneha Rao, GadgetWorld" />
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section id="pricing" className="py-20 bg-white text-center">
        <h2 className="text-4xl font-bold mb-10 text-gray-800">
          Simple Pricing for Every Retailer
        </h2>
        <PricingSection />
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="bg-gradient-to-r from-orange-500 to-amber-600 text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Supercharge Your Retail?
        </h2>
        <p className="mb-8 text-lg opacity-90">
          Start your free trial today — no credit card required!
        </p>
        <button className="bg-white text-orange-600 px-10 py-4 rounded-full font-semibold hover:scale-105 transition">
          🚀 Get Started Now
        </button>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-3">POINT OF SALE</h3>
            <p>Unified platform for billing, CRM, and inventory management.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Product</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-orange-400 transition">Modules</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">Pricing</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">Updates</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-orange-400 transition">About</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">Careers</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Follow Us</h4>
            <ul className="flex space-x-3">
              <li><a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" className="w-5" /></a></li>
              <li><a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" className="w-5" /></a></li>
              <li><a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733614.png" className="w-5" /></a></li>
            </ul>
          </div>
        </div>
        <p className="text-center text-gray-500 mt-8 text-sm">
          © 2025 POINT OF SALE. All rights reserved.
        </p>
      </footer>
      
    </div>
  );
}

/* ✅ REUSABLE COMPONENTS BELOW */

function FeatureBlock({ title, description, img, link, flip }) {
  const { isLoggedIn, setShowAuthModal, setAuthType } = useAuth();
  const navigate = useNavigate();

  const handleLearnMore = () => {
    if (!isLoggedIn) {
      setAuthType("login");
      setShowAuthModal(true);
      return;
    }
    navigate(link);
  };

  return (
    <div
      className={`flex flex-col md:flex-row items-center md:justify-between ${
        flip ? "md:flex-row-reverse" : ""
      }`}
      data-aos={flip ? "fade-left" : "fade-right"}
    >
      <div className="md:w-1/2 text-center md:text-left">
        <h3 className="text-2xl font-bold mb-3 text-orange-700">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>

        {/* 🔥 Replaced <a href> with button */}
        <button
          onClick={handleLearnMore}
          className="text-amber-600 font-medium hover:underline"
        >
          Learn More →
        </button>
      </div>

      <div className="md:w-1/2 mb-8 md:mb-0 flex justify-center">
        <img src={img} alt={title} className="w-64 h-64 object-contain drop-shadow-xl" />
      </div>
    </div>
  );
}

function WhyCard({ icon, title, text }) {
  return (
    <div className="p-8 bg-orange-50 rounded-2xl shadow hover:shadow-xl transition">
      <i className={`${icon} text-4xl text-amber-500 mb-4`}></i>
      <h3 className="text-xl font-semibold mb-2 text-gray-800">{title}</h3>
      <p className="text-gray-600">{text}</p>
    </div>
  );
}

function Testimonial({ text, name }) {
  return (
    <div className="text-black bg-white/10 p-6 rounded-xl backdrop-blur-sm">
      <p>“{text}”</p>
      <h4 className="mt-4 font-bold">— {name}</h4>
    </div>
  );
}

function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "$19/mo",
      desc: "Perfect for small stores",
      features: ["✔ 1 Store", "✔ 5 Staff Accounts", "✔ Basic Analytics"],
    },
    {
      name: "Professional",
      price: "$49/mo",
      desc: "Ideal for growing retailers",
      features: ["✔ Multi-Store Support", "✔ Advanced Analytics", "✔ 24/7 Support"],
      highlight: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "For large retail chains",
      features: ["✔ Unlimited Stores", "✔ Dedicated Manager", "✔ Full API Access"],
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
      {plans.map((p, i) => (
        <div
          key={i}
          className={`rounded-2xl p-8 transition ${
            p.highlight
              ? "border-4 border-orange-500 shadow-xl bg-orange-50"
              : "border border-orange-200 hover:shadow-2xl"
          }`}
        >
          <h3 className="text-2xl font-bold mb-4 text-orange-600">{p.name}</h3>
          <p className="text-gray-600 mb-6">{p.desc}</p>
          <p className="text-4xl font-extrabold text-orange-500 mb-6">{p.price}</p>
          <ul className="text-gray-600 space-y-2 mb-6">
            {p.features.map((f, j) => (
              <li key={j}>{f}</li>
            ))}
          </ul>
          <button className="bg-gradient-to-r from-orange-500 to-amber-400 text-white px-8 py-3 rounded-full hover:scale-105 transition">
            {p.highlight ? "Choose Plan" : "Get Started"}
          </button>
        </div>
      ))}
    </div>
  );
}