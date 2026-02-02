"use client";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-[#121212] px-6">
      <h2 className="text-center text-5xl font-bold tracking-widest text-white mb-16 uppercase">
        Contact Us
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        {/* ฝั่งซ้าย: รูปภาพและแผนที่ */}
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <img src="/team1.jpg" className="w-full aspect-[4/5] object-cover rounded-lg" alt="Team" />
            <img src="/team2.jpg" className="w-full aspect-[4/5] object-cover rounded-lg" alt="Team" />
            <img src="/team3.jpg" className="w-full aspect-[4/5] object-cover rounded-lg" alt="Team" />
          </div>
          <div className="w-full h-64 bg-slate-300 rounded-2xl overflow-hidden">
             {/* ใส่ Google Maps Embed หรือรูป Map */}
             <img src="/map-placeholder.png" className="w-full h-full object-cover" alt="Map" />
          </div>
        </div>

        {/* ฝั่งขวา: ข้อมูลติดต่อ */}
        <div className="text-white space-y-12 pl-0 md:pl-10">
          <div>
            <h3 className="text-4xl font-cursive italic mb-6">Time</h3>
            <div className="space-y-4 text-xl font-cursive italic">
              <div className="flex items-center gap-4">
                <span>Close</span> <div className="h-[2px] bg-gray-500 flex-1" />
              </div>
              <div className="flex items-center gap-4">
                <span>Open</span> <div className="h-[2px] bg-gray-500 flex-1" />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-4xl font-cursive italic mb-6">Social</h3>
            <div className="space-y-4 text-xl font-cursive italic">
              <div className="flex items-center gap-4">
                <span>Facebook</span> <div className="h-[2px] bg-gray-500 flex-1" />
              </div>
              <div className="flex items-center gap-4">
                <span>Line</span> <div className="h-[2px] bg-gray-500 flex-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <footer className="mt-20 text-center text-gray-500 text-sm">
        © 2026 Design By Arisza Thailand
      </footer>
    </section>
  );
};

export default Contact;