import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ added for navigation

export default function Modules() {
  const [activeIndex, setActiveIndex] = useState(null);
  const navigate = useNavigate(); // ✅ hook for navigation

  const modules = [
    {
      title: "Inventory Management",
      desc: "Track stock, manage product levels, and automate reorder alerts across multiple branches.",
      details:
        "Stay updated with live stock movement, supplier data, and warehouse visibility to prevent shortages or overstocking.",
    },
    {
      title: "Billing & POS",
      desc: "Fast, reliable POS integration with support for UPI, card, and contactless payments.",
      details:
        "Simplify billing, generate receipts instantly, and sync your retail data to the cloud.",
    },
    {
      title: "Customer Management (CRM)",
      desc: "Engage customers with loyalty programs, smart segmentation, and personalized offers.",
      details:
        "Build stronger relationships by tracking purchase history and automating communication.",
    },
    {
      title: "Purchase Management",
      desc: "Streamline vendor management, purchase orders, and supplier invoices.",
      details:
        "Monitor supplier performance and set automated restock rules based on demand.",
    },
    {
      title: "Sales & Order Management",
      desc: "Automate your sales flow from quotations to invoice generation.",
      details:
        "Track order status, manage returns, and integrate with delivery partners easily.",
    },
    {
      title: "Accounting & Finance",
      desc: "Simplify bookkeeping, expense tracking, and tax management.",
      details:
        "Get real-time P&L reports and integrate with popular accounting tools seamlessly.",
    },
    {
      title: "HR Management",
      desc: "Handle employee attendance, payroll, and shift scheduling effortlessly.",
      details:
        "Integrate biometrics, automate salary generation, and manage employee performance.",
    },
    {
      title: "Supply Chain & Logistics",
      desc: "Optimize your distribution network with transparent tracking and route planning.",
      details:
        "Monitor deliveries, warehouse movements, and supplier timelines in real-time.",
    },
    {
      title: "Analytics & Reports",
      desc: "Gain insights into sales, inventory, and customer trends with powerful dashboards.",
      details:
        "Generate visual reports and AI-driven predictions to make smarter decisions.",
    },
    {
      title: "E-commerce Integration",
      desc: "Connect your online store and offline POS into one unified platform.",
      details:
        "Sync inventory, manage multi-channel sales, and track online customer activity seamlessly.",
    },
  ];

  return (
    <section
      id="modules"
      className="py-16 bg-gray-200 border-t border-orange-100 shadow-inner"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-16">
        {/* Left Side */}
        <div className="lg:w-1/2 flex flex-col items-center text-center lg:text-left">
          <h2 className="text-3xl font-bold mb-6 leading-snug text-gray-900 max-w-md">
            Manage your retail operations with our{" "}
            <span className="text-orange-500">powerful ERP modules</span>
          </h2>
          <img
            src="https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=1000&q=80"
            alt="Retail ERP System"
            className="rounded-2xl shadow-xl hover:shadow-orange-200/70 hover:scale-[1.03] transition-transform duration-500 max-w-md border border-orange-100 bg-white/70 backdrop-blur-md"
          />
        </div>

        {/* Right Side */}
        <div className="lg:w-1/2 relative flex flex-col justify-center bg-white/80 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-orange-100/80 hover:shadow-orange-200/70 transition-all duration-500">
          <div className="absolute left-4 top-0 h-full border-l-2 border-orange-400/40"></div>

          {modules.map((module, index) => (
            <div
              key={index}
              className="relative pl-12 mb-10 cursor-pointer group"
              onClick={() =>
                setActiveIndex(activeIndex === index ? null : index)
              }
            >
              {/* Circle Icon */}
              <div className="absolute left-0 top-0 w-8 h-8 bg-orange-100 border-2 border-orange-500 rounded-full flex items-center justify-center text-orange-500 font-bold shadow-sm group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                ➤
              </div>

              {/* Title */}
              <h3 className="font-semibold text-lg text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                {module.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-800 transition-colors">
                {module.desc}
              </p>

              {/* Expanded Details */}
              {activeIndex === index && (
                <div className="mt-3 bg-orange-50/80 backdrop-blur-md p-4 rounded-xl border border-orange-200 shadow-sm transition-all duration-300">
                  <p className="text-gray-700 text-sm mb-3">{module.details}</p>

                  {/* ✅ Conditional Navigation */}
                  {module.title === "Billing & POS" ? (
                    <button
                      onClick={() => navigate("/billing-pos")}
                      className="text-white bg-[#06acb5] hover:bg-[#ff6a00] px-4 py-2 rounded-full text-sm font-medium transition"
                    >
                      Learn More
                    </button>
                  ) : (
                    <a
                      href="#"
                      className="text-white bg-[#06acb5] hover:bg-[#ff6a00] px-4 py-2 rounded-full text-sm font-medium transition"
                    >
                      Learn More
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
