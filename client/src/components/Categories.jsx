import React from "react";
import { UtensilsCrossed, Truck, Leaf } from "lucide-react";

const Categories = () => {
  return (
    <section id="categories" className="bg-[#FFF8F1] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* --- KIRI: Bento Grid Images --- */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          
          {/* Main Large Card (Burger) */}
          <div className="relative col-span-1 row-span-2 group overflow-hidden rounded-[40px] shadow-2xl shadow-orange-200/50 h-[400px] md:h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800" 
              alt="Tasty Burger" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Overlay Text */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 md:p-10">
              <h3 className="text-white text-3xl md:text-4xl font-black leading-tight tracking-tighter uppercase italic">
                Tasty<br/>Burger
              </h3>
              <p className="text-orange-400 font-bold text-xs mt-2 tracking-widest uppercase">New!</p>
            </div>
          </div>

          {/* Top Right Card (Waffle) */}
          <div className="relative h-[190px] md:h-[240px] group overflow-hidden rounded-[35px] shadow-xl shadow-orange-100">
            <img 
              src="https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=600" 
              alt="Waffle" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>

          {/* Bottom Right Card (Fried Foods) */}
          <div className="relative h-[190px] md:h-[240px] group overflow-hidden rounded-[35px] shadow-xl shadow-orange-100">
            <img 
              src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600" 
              alt="Fried Foods" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors flex items-center justify-center">
               <button className="px-6 py-2 bg-white/30 backdrop-blur-md text-white border border-white/40 rounded-full font-bold uppercase text-[10px] tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Order Now
               </button>
            </div>
          </div>
        </div>

        {/* --- KANAN: Text Info --- */}
<div className="lg:col-span-5 space-y-10">
  <div>
    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight uppercase italic">
      Our Categories
    </h2>
    <div className="w-16 h-1.5 bg-red-500 rounded-full shadow-lg shadow-red-200"></div>
  </div>

  <div className="space-y-10">
    {/* Item 1 - Food */}
    <div className="flex items-center gap-6 group cursor-pointer">
      <div className="w-16 h-16 shrink-0 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-200 group-hover:scale-110 transition-transform">
        <UtensilsCrossed className="text-white w-8 h-8 drop-shadow-md" />
      </div>
      <div>
        <h4 className="font-extrabold text-gray-900 text-xl mb-1">Grab Your Delicious Food</h4>
        <p className="text-gray-500 text-sm font-medium leading-relaxed">We prepare delicious food for you, we are always here for you.</p>
      </div>
    </div>

    {/* Item 2 - Delivery */}
    <div className="flex items-center gap-6 group cursor-pointer">
      <div className="w-16 h-16 shrink-0 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
        <Truck className="text-white w-8 h-8 drop-shadow-md" />
      </div>
      <div>
        <h4 className="font-extrabold text-gray-900 text-xl mb-1">Fastest Delivery Service</h4>
        <p className="text-gray-500 text-sm font-medium leading-relaxed">We prepare delicious food for you, we are always here for you.</p>
      </div>
    </div>

    {/* Item 3 - Healthy */}
    <div className="flex items-center gap-6 group cursor-pointer">
      <div className="w-16 h-16 shrink-0 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg shadow-green-200 group-hover:scale-110 transition-transform">
        <Leaf className="text-white w-8 h-8 drop-shadow-md" />
      </div>
      <div>
        <h4 className="font-extrabold text-gray-900 text-xl mb-1">Fresh Healthy Ingredients</h4>
        <p className="text-gray-500 text-sm font-medium leading-relaxed">We prepare delicious food for you, we are always here for you.</p>
      </div>
    </div>
  </div>
</div>
      </div>
    </section>
  );
};

export default Categories;