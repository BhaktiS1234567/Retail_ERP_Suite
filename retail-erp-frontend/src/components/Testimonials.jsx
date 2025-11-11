import React from "react";

const testimonials = [
  {
    text: "“This ERP transformed how we manage our stores — everything from POS to analytics just works seamlessly!”",
    name: "Riya Sharma",
    role: "Operations Head, TrendZone",
  },
  {
    text: "“We reduced manual errors and improved our billing speed by 40%. Super easy to use!”",
    name: "Amit Verma",
    role: "Owner, SuperMart",
  },
  {
    text: "“The analytics dashboard gave us complete visibility on our performance — love it!”",
    name: "Neha Gupta",
    role: "Finance Manager, StyleHub",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-[#006d77] mb-10 font-[Caveat]">
          What Our Clients Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="p-8 bg-white/70 backdrop-blur-md rounded-2xl border border-white/30 shadow hover:shadow-md transition"
            >
              <p className="text-slate-700 text-sm mb-4">{item.text}</p>
              <h4 className="font-semibold text-orange-600">{item.name}</h4>
              <p className="text-xs text-slate-500">{item.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
