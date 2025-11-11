import React from "react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative bg-white text-gray-900 py-24 md:py-32 overflow-hidden"
    >
      {/* Background Accents */}
      <div className="absolute -top-20 -left-40 w-96 h-92 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute -bottom-32 -right-40 w-[28rem] h-[28rem] bg-white rounded-full blur-3xl opacity-40"></div>

      {/* Content */}
      <div className="relative max-w-5xl mx-auto text-center px-6 z-10">
        {/* Tagline */}
        <p className="text-sm font-extrabold tracking-widest text-orange-500 uppercase mb-4">
          Retail ERP System
        </p>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-semibold leading-tight mb-4">
          Empower Your{" "}
          <span className="text-amber-600">Retail Business</span> with One Smart
          ERP
        </h1>

        {/* Subtext */}
        <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto mb-10">
          Manage billing, inventory, CRM, accounting, and analytics — all in one
          intelligent ERP suite built for retail success.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#modules"
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition shadow-md"
          >
            Explore Business
          </a>
        </div>

        {/* Rating Line */}
        <div className="mt-6 flex items-center justify-center gap-2 text-gray-500 text-sm">
          <span role="img" aria-label="stars">
            ⭐⭐⭐⭐⭐
          </span>
          <span>Average 4.8 Rating by Our Users</span>
        </div>
      </div>
    </section>
  );
}
