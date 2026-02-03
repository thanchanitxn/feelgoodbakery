"use client";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-[#121212] px-6">
      <h2 className="text-center text-5xl font-bold tracking-widest text-white mb-20 uppercase">
        Contact Us
      </h2>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        {/* ฝั่งซ้าย: รูปภาพทีมงาน และ แผนที่ */}
        <div className="space-y-6">
          {/* Grid รูปทีมงาน 3 คน */}
          <div className="grid grid-cols-3 gap-4">
            <img 
              src="/cook1.jpg" 
              className="w-full aspect-[4/5] object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-500" 
              alt="Team 1" 
            />
            <img 
              src="/cook2.jpg" 
              className="w-full aspect-[4/5] object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-500" 
              alt="Team 2" 
            />
            <img 
              src="/cook3.jpg" 
              className="w-full aspect-[4/5] object-cover rounded-lg grayscale hover:grayscale-0 transition-all duration-500" 
              alt="Team 3" 
            />
          </div>
          
          {/* Fake Map (ใช้ Google Maps Embed และปรับสีให้ Dark) */}
          <div className="w-full h-72 bg-gray-800 rounded-2xl overflow-hidden shadow-inner border border-white/5 relative">
             <iframe 
               width="100%" 
               height="100%" 
               frameBorder="0" 
               scrolling="no" 
               src="https://maps.google.com/maps?q=Siam%20Paragon&t=m&z=15&output=embed&iwloc=near"
               title="Fake Map"
               className="grayscale opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
               style={{ filter: "invert(90%) hue-rotate(180deg)" }} // เทคนิคกลับสีให้เป็น Dark Map
             ></iframe>
          </div>
        </div>

        {/* ฝั่งขวา: ข้อมูลติดต่อ (เปลี่ยนเส้นบรรทัดเป็นข้อความ) */}
        <div className="text-white space-y-12 pl-0 md:pl-10 flex flex-col justify-center">
          
          {/* Time Section */}
          <div>
            <h3 className="text-5xl font-cursive mb-6 text-[#d4a373]">Time</h3>
            <div className="space-y-4 text-3xl font-cursive text-gray-300">
              <div className="flex items-baseline justify-between border-b border-gray-800 pb-2">
                <span className="w-32">Open</span> 
                <span className="text-white text-4xl">08:00 AM</span>
              </div>
              <div className="flex items-baseline justify-between border-b border-gray-800 pb-2">
                <span className="w-32">Close</span> 
                <span className="text-white text-4xl">20:00 PM</span>
              </div>
            </div>
          </div>

          {/* Social Section */}
          <div>
            <h3 className="text-5xl font-cursive mb-6 text-[#d4a373]">Social</h3>
            <div className="space-y-4 text-3xl font-cursive text-gray-300">
              <div className="flex items-baseline justify-between border-b border-gray-800 pb-2">
                <span className="w-32">Facebook</span> 
                <a href="#" className="text-white hover:text-[#d4a373] transition-colors">
                  Feel Good Bakery
                </a>
              </div>
              <div className="flex items-baseline justify-between border-b border-gray-800 pb-2">
                <span className="w-32">Line</span> 
                <a href="#" className="text-white hover:text-[#d4a373] transition-colors">
                  @feelgoodbakery
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      <footer className="mt-24 text-center text-gray-600 text-sm font-light tracking-widest">
        © 2026 Design By Arisza Thailand
      </footer>
    </section>
  );
};

export default Contact;