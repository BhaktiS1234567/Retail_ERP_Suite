import React from "react";

const BenefitsSection = () => {
  return (
    <section
      id="benefits"
      className="py-16 bg-white text-center relative overflow-hidden backdrop-blur-md border-t border-white/10"
    >
      {/* ✅ Inline style tag for Tailwind keyframes */}
      <style>
        {`
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spin-slow 30s linear infinite;
          }
        `}
      </style>

      <div className="max-w-6xl mx-auto px-6">
        {/* ===== Heading ===== */}
        <div className="mb-10">
          <h3 className="text-orange-500 font-extrabold tracking-wide uppercase mb-1 text-sm">
            Why Choose Retail ERP Suite?
          </h3>
          <h2 className="text-3xl md:text-4xl font-[Caveat] font-bold text-black mb-3">
            The all-in-one solution for growing retail businesses
          </h2>
          <p className="text-gray-700 max-w-xl mx-auto text-sm">
            Experience automation, analytics, and control — all in one cloud-based ERP built to
            simplify your retail operations.
          </p>
        </div>

        {/* ===== Feature Highlights ===== */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              icon: "https://cdn-icons-png.flaticon.com/512/1041/1041916.png",
              title: "Unified Dashboard",
              desc: "Control sales, stock, finance, and HR from one clean dashboard — anytime, anywhere.",
            },
            {
              icon: "https://cdn-icons-png.flaticon.com/512/2972/2972473.png",
              title: "AI-Powered Insights",
              desc: "Smart data-driven analytics to track growth, predict sales, and optimize performance.",
            },
            {
              icon: "https://cdn-icons-png.flaticon.com/512/1077/1077012.png",
              title: "Seamless Integration",
              desc: "Easily connect your POS, CRM, and accounting systems for a smooth, unified workflow.",
            },
          ].map((item, i) => (
            <a
              key={i}
              href="#benefits"
              className="p-8 bg-white/70 hover:bg-orange-50 backdrop-blur-md rounded-2xl shadow-md border border-orange-100 hover:shadow-lg transition transform hover:-translate-y-1"
            >
              <img src={item.icon} alt={item.title} className="w-12 mx-auto mb-4" />
              <h3 className="font-semibold text-lg text-black mb-2">{item.title}</h3>
              <p className="text-gray-800 text-sm">{item.desc}</p>
            </a>
          ))}
        </div>

        {/* ===== Interactive Circle ===== */}
        <div className="relative flex items-center justify-center group">
          {/* Center Logo */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <a
              href="#benefits"
              className="bg-white shadow-md rounded-full p-6 border border-slate-200 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/906/906343.png"
                alt="ERP Center Logo"
                className="w-12 h-12 object-contain group-hover:scale-110 transition-transform duration-500"
              />
            </a>
          </div>

          {/* Outer Circle */}
          <div className="relative w-[350px] h-[350px] mx-auto">
            <div className="absolute inset-0 rounded-full border border-orange-200 opacity-30 animate-spin-slow"></div>

            {/* Benefit Icons */}
            <div className="absolute w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              {[
                { pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-3", icon: "https://cdn-icons-png.flaticon.com/512/2910/2910768.png", label: "Automation" },
                { pos: "top-1/4 right-0 translate-x-5 -translate-y-3", icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", label: "Team Productivity" },
                { pos: "bottom-1/3 right-2 translate-x-1", icon: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png", label: "Insights & Reports" },
                { pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-4", icon: "https://cdn-icons-png.flaticon.com/512/3208/3208676.png", label: "Cost Efficiency" },
                { pos: "bottom-1/3 left-0 -translate-x-5", icon: "https://cdn-icons-png.flaticon.com/512/2913/2913504.png", label: "Data Insights" },
                { pos: "top-1/4 left-0 -translate-x-5", icon: "https://cdn-icons-png.flaticon.com/512/942/942799.png", label: "Cloud Security" },
              ].map((b, i) => (
                <a
                  key={i}
                  href="#benefits"
                  className={`absolute ${b.pos} flex flex-col items-center hover:scale-110 transition-transform duration-300 cursor-pointer`}
                >
                  <img src={b.icon} className="w-7 mb-1" alt={b.label} />
                  <p className="text-[10px] font-medium text-slate-700">{b.label}</p>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10">
          <a
            href="#benefits"
            className="bg-orange-500 text-white hover:bg-orange-600 font-semibold px-8 py-3 text-sm rounded-full inline-block transition shadow-md"
          >
            Explore ERP Benefits
          </a>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
