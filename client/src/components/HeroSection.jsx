import React from "react";
// Gabungkan semua dalam satu baris import saja
import { Play, Truck } from "lucide-react"; 

const HeroSection = () => {
  return (
    <section id="home" className="relative w-full min-h-screen pt-28 md:pt-36 pb-12 px-4 md:px-12 bg-[#FFF8F1] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Sisi Kiri: Teks */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 md:space-y-8 z-10 order-2 lg:order-1">
          <div className="inline-block px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-xs md:sm font-semibold animate-bounce">
            😋 Hunger is no more!
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight">
            Healthy <span className="text-orange-500">Eating</span> is <br className="hidden md:block" />
            an Important Part <br className="hidden md:block" />
            of Lifestyle
          </h1>
          
          <p className="text-gray-600 text-base md:text-lg max-w-md">
            We prepare delicious food with fresh ingredients for you, we are always here for you.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 w-full sm:w-auto">
            <button className="w-full sm:w-auto px-8 py-4 bg-orange-500 text-white rounded-full font-bold shadow-lg shadow-orange-200 hover:scale-105 active:scale-95 transition-all">
              Explore New
            </button>
            
            <button className="flex items-center gap-2 font-bold text-gray-800 hover:text-orange-500 transition-colors group">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md group-hover:bg-orange-50 transition-all">
                <Play fill="currentColor" size={20} />
              </div>
              Watch Video
            </button>
          </div>
        </div>

        {/* Sisi Kanan: Gambar & Glass Floating Card */}
        <div className="relative flex justify-center items-center order-1 lg:order-2">
          {/* Efek Cahaya Belakang */}
          <div className="absolute w-[70%] h-[70%] bg-yellow-400 rounded-full -z-10 blur-[80px] opacity-30 animate-pulse"></div>
          
          <div className="relative w-full max-w-[300px] sm:max-w-[400px] lg:max-w-md">
            {/* Gambar Salad */}
            <img 
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000" 
              alt="Salad" 
              className="rounded-full border-[10px] md:border-[15px] border-white shadow-2xl animate-[spin_100s_linear_infinite]"
            />
            
            {/* Tag Diskon */}
            <div className="absolute -top-2 -right-2 md:top-0 md:right-0 w-16 h-16 md:w-22 md:h-22 bg-green-500 text-white rounded-full flex flex-col items-center justify-center font-bold border-4 border-white rotate-12 shadow-lg z-20">
              <span className="text-sm md:text-xl">20%</span>
              <span className="text-[8px] md:text-[10px]">OFF</span>
            </div>

            {/* Floating Card (Clear Glass Design) */}
            <div className="absolute -bottom-6 -left-4 md:bottom-10 md:-left-10 bg-white/40 backdrop-blur-md p-3 md:p-4 rounded-xl md:rounded-2xl shadow-xl flex items-center gap-2 md:gap-3 border border-white/50 z-20">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center text-orange-500 shadow-sm border border-white/30">
                <Truck size={24} strokeWidth={2.5} />
              </div>
              <div className="text-left">
                <p className="text-[10px] md:text-xs font-bold text-gray-900 tracking-tight">Fast Delivery</p>
                <p className="text-[8px] md:text-[10px] text-gray-600 font-medium">Within 30 Mins</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;