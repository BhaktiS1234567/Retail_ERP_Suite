import React, { useState } from "react";

const faqs = [
  {
    q: "What is Retail ERP Suite?",
    a: "It’s an all-in-one ERP platform designed for retail operations — billing, CRM, inventory, and more.",
  },
  {
    q: "Can it work on mobile and tablets?",
    a: "Yes! The ERP Suite is fully responsive and optimized for mobile use.",
  },
  {
    q: "How secure is my data?",
    a: "We use SSL encryption and cloud security to keep your business data protected at all times.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Yes, you can explore all features in our 14-day free trial without commitment.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-100 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 items-center gap-10">
        {/* LEFT IMAGE */}
        <div className="flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
            alt="FAQ Illustration"
            className="w-80 md:w-96 drop-shadow-lg"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-3xl font-bold text-[#006d77] mb-8 font-[Caveat] text-center md:text-left">
            Frequently Asked Questions
          </h2>

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-slate-300/50 py-4"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex justify-between items-center text-left"
              >
                <span className="font-semibold text-black">{faq.q}</span>
                <span className="text-slate-500 font-bold">
                  {open === index ? "-" : "+"}
                </span>
              </button>

              {open === index && (
                <p className="mt-2 text-slate-600 text-sm transition-all duration-300">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
