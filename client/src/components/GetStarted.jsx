import React from "react";
import { HandCoins, TrendingUp, ChevronRight } from "lucide-react";

const GetStarted = () => {
  return (
    <section id="contact"className="bg-[#FFF8F1] py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* --- SISI KIRI: Konten Teks --- */}
        <div className="space-y-8 order-2 lg:order-1">
          <div className="space-y-4">
            <span className="text-red-500 font-bold uppercase tracking-widest text-xs md:text-sm">
              Pizza Delivery
            </span>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-tight">
              Get Started Today!
            </h2>
            <div className="w-20 h-1.5 bg-red-600 rounded-full"></div>
            
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 leading-snug pt-4">
              Everything you need to build an amazing food restaurant responsive website.
            </h3>
            <p className="text-gray-500 leading-relaxed text-sm md:text-base max-w-xl">
              Hendrerit in vulputate velit esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue duis.
            </p>
          </div>

          {/* Fitur Kecil - Bento Style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white/60 backdrop-blur-md p-6 rounded-[35px] shadow-sm border border-white flex flex-col items-center text-center space-y-3 hover:shadow-md transition-all">
              <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-500">
                <HandCoins size={28} strokeWidth={2.5} />
              </div>
              <h4 className="font-extrabold text-gray-900">Food Order</h4>
              <p className="text-xs text-gray-500 font-medium">Food is an important part of a balanced diet.</p>
            </div>

            <div className="bg-white/60 backdrop-blur-md p-6 rounded-[35px] shadow-sm border border-white flex flex-col items-center text-center space-y-3 hover:shadow-md transition-all">
              <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500">
                <TrendingUp size={28} strokeWidth={2.5} />
              </div>
              <h4 className="font-extrabold text-gray-900">Promote Restaurant</h4>
              <p className="text-xs text-gray-500 font-medium">Food is an important part of a balanced diet.</p>
            </div>
          </div>
        </div>

        {/* --- SISI KANAN: Gambar dengan Lingkaran Kuning --- */}
        <div className="relative order-1 lg:order-2 flex justify-center items-center">
          {/* Lingkaran Kuning di Belakang */}
          <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[450px] lg:h-[450px] bg-[#FFD93D] rounded-full -z-10"></div>
          
          <div className="relative">
            {/* Gambar Orang Makan Pizza (Tanpa Background) */}
            <img 
              src="https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=800" 
              alt="Enjoying Pizza" 
              className="w-full max-w-[320px] md:max-w-[450px] object-contain drop-shadow-2xl"
            />
            
            {/* Floating Kentang (Pake Container Glass agar lebih Clean) */}
            <div className="absolute -top-4 -right-2 md:top-4 md:-right-8 animate-bounce">
              <div className="bg-white/80 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-white flex items-center justify-center">
                <span className="text-4xl md:text-5xl drop-shadow-sm">🍟</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default GetStarted;