import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#FFF8F1] pt-20 pb-10 px-6 border-t border-orange-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* --- KOLOM 1: Brand & Bio --- */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-orange-200">
              N
            </div>
            <span className="text-2xl font-black text-gray-900 tracking-tight">Nomnom</span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
            We prepare delicious food with fresh ingredients for you. Our mission is to bring happiness through every bite.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
              <a 
                key={index} 
                href="#" 
                className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400 hover:bg-orange-500 hover:text-white hover:shadow-orange-200 transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* --- KOLOM 2: Quick Links --- */}
        <div>
          <h4 className="font-bold text-gray-900 text-lg mb-6 uppercase tracking-wider">About Us</h4>
          <ul className="space-y-4">
            {["Our Story", "Our Locations", "Current Deals", "Contact Us"].map((item) => (
              <li key={item}>
                <a href="#" className="text-gray-500 hover:text-orange-500 text-sm transition-colors font-medium">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* --- KOLOM 3: Menu --- */}
        <div>
          <h4 className="font-bold text-gray-900 text-lg mb-6 uppercase tracking-wider">Our Menu</h4>
          <ul className="space-y-4">
            {["Pizza", "Pasta", "Dessert", "Take & Bake"].map((item) => (
              <li key={item}>
                <a href="#" className="text-gray-500 hover:text-orange-500 text-sm transition-colors font-medium">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* --- KOLOM 4: Contact Info --- */}
        <div>
          <h4 className="font-bold text-gray-900 text-lg mb-6 uppercase tracking-wider">Our Location</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-gray-500 text-sm">
              <MapPin size={18} className="text-orange-500 shrink-0" />
              <span>123 Food Street, Delicious City, FC 45678</span>
            </li>
            <li className="flex items-center gap-3 text-gray-500 text-sm">
              <Phone size={18} className="text-orange-500 shrink-0" />
              <span>+1 (234) 567-890</span>
            </li>
            <li className="flex items-center gap-3 text-gray-500 text-sm">
              <Mail size={18} className="text-orange-500 shrink-0" />
              <span>hello@nomnom.com</span>
            </li>
          </ul>
        </div>

      </div>

      {/* --- BOTTOM BAR --- */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-gray-200/60 flex flex-col md:row justify-between items-center gap-4 text-gray-400 text-xs font-medium">
        <p>© 2026 Nomnom Food. All Rights Reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-gray-600">Privacy Policy</a>
          <a href="#" className="hover:text-gray-600">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;