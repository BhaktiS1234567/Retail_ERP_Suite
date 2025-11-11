import React from "react";

const CTA = () => {
  return (
    <section className="relative bg-gradient-to-b from-orange-400 to-yellow-200 py-20 text-center overflow-hidden border-t border-white/30">
      {/* Decorative Blur Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 left-10 w-72 h-72 bg-white/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-orange-300/30 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
          Transform Your Retail Business Today
        </h2>
        <p className="text-gray-900 text-base md:text-lg mb-10 max-w-2xl mx-auto">
          Try Retail ERP Suite and experience seamless control over all your operations.
        </p>

        <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl px-10 py-3 border border-orange-300">
          Start Free Trial
        </button>
      </div>
    </section>
  );
};

export default CTA;
