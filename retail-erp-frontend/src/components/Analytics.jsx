import React from "react";

const Analytics = () => {
  return (
    <section className="bg-gradient-to-b from-orange-400 to-yellow-200 py-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-6 gap-12">
        
        {/* ===== Left Content ===== */}
        <div className="md:w-1/2 space-y-6 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-black">
            Real-time Analytics Dashboard
          </h2>
          <p className="text-gray-900 text-sm md:text-base leading-relaxed">
            Visualize key metrics, revenue, and sales performance with intuitive charts to make
            data-backed decisions.
          </p>
          <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 border border-orange-300">
            View Reports
          </button>
        </div>

        {/* ===== Right Image ===== */}
        <div className="md:w-1/2 flex justify-center">
          <div className="bg-white/70 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-white/50">
            <img
              src="https://brooksgroup.com/wp-content/uploads/2023/03/Improve-Sales-Performance-Brooks-Group-Image-01.png"
              alt="Analytics chart"
              className="rounded-xl shadow-md w-full md:w-[85%] mx-auto hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
