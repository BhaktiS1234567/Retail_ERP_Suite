import React from "react";

export default function TrustedBy() {
  return (
    <section className="py-12 bg-amber-50 text-center border-t border-amber-100">
      <h3 className="text-amber-800 font-medium mb-6">
        Trusted by 1,000+ Retailers Worldwide
      </h3>

      <div className="flex flex-wrap justify-center gap-8 opacity-80 hover:opacity-100 transition duration-300">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
          className="h-6 brightness-0"
          alt="Amazon"
        />
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg"
          className="h-6 brightness-0"
          alt="IBM"
        />
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          className="h-6 brightness-0"
          alt="Netflix"
        />
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
          className="h-6 brightness-0"
          alt="Apple"
        />
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
          className="h-6 brightness-0"
          alt="Microsoft"
        />
      </div>
    </section>
  );
}
