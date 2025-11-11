import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        
        {/* Brand Info */}
        <div>
          <h3 className="text-white font-semibold mb-3">Retail ERP Suite</h3>
          <p>Unified platform for billing, CRM, and inventory management.</p>
        </div>

        {/* Product Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Product</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Modules</a></li>
            <li><a href="#" className="hover:text-white transition">Pricing</a></li>
            <li><a href="#" className="hover:text-white transition">Updates</a></li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Company</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">About</a></li>
            <li><a href="#" className="hover:text-white transition">Careers</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Follow Us</h4>
          <ul className="flex space-x-3">
            <li>
              <a href="#">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                  alt="Facebook"
                  className="w-5 hover:scale-110 transition-transform duration-300"
                />
              </a>
            </li>
            <li>
              <a href="#">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
                  alt="Twitter"
                  className="w-5 hover:scale-110 transition-transform duration-300"
                />
              </a>
            </li>
            <li>
              <a href="#">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733614.png"
                  alt="LinkedIn"
                  className="w-5 hover:scale-110 transition-transform duration-300"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <p className="text-center text-gray-500 mt-8 text-sm">
        © 2025 <span className="text-orange-400">Retail ERP Suite</span>. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
