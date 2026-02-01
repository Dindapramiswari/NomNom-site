import React from "react";
import { ChevronLeft, ChevronRight, Heart, Star } from "lucide-react";

const menuItems = [
  { id: 1, name: "Berries Salad", price: "5.00", color: "bg-[#FF8A8A]", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=500" },
  { id: 2, name: "Healthy Salad", price: "3.00", color: "bg-[#FFB37E]", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=500" },
  { id: 3, name: "Garden Salad", price: "4.00", color: "bg-[#8DE4AF]", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500" },
  { id: 4, name: "Mixed Bowl", price: "5.00", color: "bg-[#A29BFE]", img: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=500" },
];

const FeaturedMenu = () => {
  return (
    <section id="menu" className="bg-[#FFF8F1] pb-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        
        {/* Kontainer Putih Melengkung */}
        <div className="bg-white/70 backdrop-blur-md rounded-[40px] md:rounded-[60px] p-6 md:p-16 shadow-xl shadow-orange-100/50">
          
          {/* Navigasi (Tetap di samping untuk Desktop) */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-6 z-20 hidden sm:block">
            <button className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-all text-gray-400 hover:text-orange-500">
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-6 z-20 hidden sm:block">
            <button className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-all text-gray-400 hover:text-orange-500">
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Grid Kartu yang Responsive */}
          {/* Mobile: 1 kolom | Tablet: 2 kolom | Desktop: 4 kolom */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-20 gap-x-6 md:gap-x-10 w-full pt-10">
            {menuItems.map((item) => (
              <div key={item.id} className="relative flex flex-col items-center group">
                
                {/* Image Overlap (Ukuran adaptif) */}
                <div className="z-10 -mb-16 transform group-hover:rotate-12 transition-transform duration-500 cursor-pointer">
                  <img 
                    src={item.img} 
                    className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full object-cover border-[6px] border-white shadow-2xl" 
                    alt={item.name}
                  />
                </div>

                {/* Card Body (Warna Solid Kembali!) */}
                <div className={`${item.color} w-full rounded-[40px] pt-20 pb-8 px-5 md:px-6 text-center text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-2`}>
                  <h3 className="font-bold text-lg md:text-xl mb-1 truncate px-2">{item.name}</h3>
                  
                  <div className="flex items-center justify-center gap-1 mb-4">
                    <span className="text-lg font-bold">${item.price}</span>
                    <Heart size={16} className="ml-2 fill-white opacity-80" />
                  </div>

                  <button className="w-full py-3 bg-white/20 hover:bg-white/40 rounded-2xl text-[10px] md:text-xs font-bold transition-all flex items-center justify-center gap-2 uppercase tracking-wider">
                    Order Now <ChevronRight size={14} />
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-1 text-[10px] opacity-80 font-medium">
                    <Star size={10} className="fill-white text-white" />
                    <span>5.0 (Review)</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturedMenu;