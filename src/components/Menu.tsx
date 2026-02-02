"use client";

const Menu = () => {
  return (
    <div className="min-h-screen bg-black py-20 relative overflow-hidden">
      <h2 className="text-center text-5xl font-bold tracking-widest text-white mb-16 uppercase">
        OUR MENU
      </h2>
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        {/* รูปเค้กหลัก */}
        <div className="flex-1 flex justify-center scale-110">
          <img src="/main-cake.png" alt="Featured Cake" className="drop-shadow-[0_20px_50px_rgba(255,255,255,0.1)]" />
        </div>

        {/* Card รายละเอียด */}
        <div className="w-full md:w-96 bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
           <h3 className="text-right text-sm italic text-gray-400 mb-4">Detail</h3>
           <h4 className="text-2xl font-cursive mb-6 text-white text-center">Cake Detail</h4>
           <div className="space-y-3 mb-10">
              {[1, 2, 3, 4].map(i => <div key={i} className="h-1 bg-gray-500/50 w-full" />)}
           </div>
           <div className="flex justify-between items-center text-xl font-cursive">
              <span>Price</span>
              <span className="bg-gray-400/30 px-4 py-1 rounded">120</span>
              <span>$</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;