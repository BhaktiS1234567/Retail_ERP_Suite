import React from "react";

export default function ImagePreview() {
  return (
    <section
      id="hero-image"
      className="relative py-12 flex justify-center bg-gradient-to-b from-white to-orange-500"
    >
      <div className="max-w-6xl w-full px-6 relative z-10">
        <div className="mx-auto rounded-xl shadow-xl overflow-hidden border border-white/30 bg-white/60 backdrop-blur-lg transform hover:scale-[1.02] transition duration-500">
          <img
            src="https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/c05c11173479219.649138cc86384.png"
            alt="ERP Dashboard Preview"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* Optional soft orange overlay for Korona glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-orange-500/70 via-orange-400/10 to-transparent pointer-events-none"></div>
    </section>
  );
}
