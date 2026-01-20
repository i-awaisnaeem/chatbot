"use client";
import { useState } from "react"; // Added for mobile menu toggle
import Chatbot from "./components/Chatbot";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
          <span className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">LifeSaver<span className="text-blue-600">Cert</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10 text-[15px] font-semibold text-slate-600">
          <a href="#" className="hover:text-blue-600 transition-colors">Home</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Courses</a>
          <a href="#" className="hover:text-blue-600 transition-colors">For Groups</a>
          <a href="#" className="hover:text-blue-600 transition-colors">Verify Cert</a>
          <a href="#" className="hover:text-blue-600 transition-colors">About</a>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <button className="hidden sm:block text-[15px] font-bold text-slate-700 hover:text-blue-600">Log In</button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 md:px-7 py-2.5 md:py-3 rounded-full text-sm md:text-[15px] font-bold shadow-lg transition-all">
            Get Certified
          </button>
          
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-100 p-6 space-y-4 shadow-xl animate-in slide-in-from-top duration-300">
          <a href="#" className="block font-semibold text-slate-600 hover:text-blue-600">Home</a>
          <a href="#" className="block font-semibold text-slate-600 hover:text-blue-600">Courses</a>
          <a href="#" className="block font-semibold text-slate-600 hover:text-blue-600">For Groups</a>
          <a href="#" className="block font-semibold text-slate-600 hover:text-blue-600">Verify Cert</a>
          <a href="#" className="block font-semibold text-slate-600 hover:text-blue-600">About</a>
          <div className="pt-4 border-t border-gray-50 flex flex-col gap-4">
            <button className="text-left font-bold text-slate-700">Log In</button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <header className="relative pt-28 pb-16 lg:pt-48 lg:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold mb-6 lg:mb-8">
              <span>⭐</span> #1 Rated Online CPR Certification
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-[900] text-slate-900 mb-6 lg:mb-8 leading-[1.1] tracking-tight">
              Save a Life Today.<br />
              <span className="text-blue-600">Get Certified.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 mb-8 lg:mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Nationally accredited <strong>CPR, AED, and First Aid training</strong>. 
              Instant certification, 100% money-back guarantee.
            </p>
            <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-lg px-12 py-4 md:py-5 rounded-2xl font-bold shadow-xl shadow-blue-200 transition-all">
              Start Your Course
            </button>
          </div>
          <div className="relative rounded-[24px] lg:rounded-[32px] overflow-hidden shadow-2xl border-4 md:border-8 border-white order-1 lg:order-2">
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
              alt="CPR Training" 
              className="w-full aspect-video lg:aspect-[4/3] object-cover"
            />
          </div>
        </div>
      </header>

      {/* --- ACCREDITATION --- */}
      <section className="py-12 lg:py-16 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-400">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-8 lg:mb-12">Accredited & Recognized By</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-24 items-center opacity-50 grayscale scale-90 md:scale-100">
             <span className="font-bold text-lg md:text-xl text-center">National Safety Council</span>
             <span className="font-black text-3xl md:text-4xl text-orange-600">OSHA</span>
             <span className="font-bold text-lg md:text-xl">International CPR Board</span>
             <span className="font-bold text-xl md:text-2xl text-red-600 border-b-2 md:border-b-4 border-red-600 italic">AHA Guidelines</span>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section className="py-16 lg:py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 lg:mb-16 text-slate-900">Why Choose LifeSaverCert?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {[
            { title: "Instant Certification", icon: "⚡", desc: "Pass the exam and print your card immediately. Official card mailed next day." },
            { title: "98% Acceptance Rate", icon: "✅", desc: "Follows AHA & ECC/ILCOR guidelines, accepted by employers nationwide." },
            { title: "Money-Back Guarantee", icon: "🛡️", desc: "If your employer doesn't accept our certification, we'll give you a full refund." }
          ].map((item, i) => (
            <div key={i} className="p-8 lg:p-10 bg-slate-50 rounded-[24px] lg:rounded-[32px] border border-slate-100 hover:shadow-lg transition-all">
              <div className="text-3xl lg:text-4xl mb-4 lg:mb-6">{item.icon}</div>
              <h3 className="text-lg lg:text-xl font-bold mb-3 lg:mb-4 text-slate-900">{item.title}</h3>
              <p className="text-slate-600 text-sm lg:text-[15px] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- POPULAR COURSES SECTION --- */}
      <section className="py-16 lg:py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 lg:mb-12 text-center md:text-left">
            <div className="mb-4 md:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 lg:mb-4">Popular Courses</h2>
              <p className="text-slate-500 text-sm md:text-base">All courses include free unlimited retakes.</p>
            </div>
            <a href="#" className="text-blue-600 font-bold hover:underline">View All Courses →</a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-slate-100 flex flex-col transition-transform hover:-translate-y-1">
              <div className="relative h-40 lg:h-48">
                <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="CPR" />
                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold shadow-sm">Best Seller</span>
              </div>
              <div className="p-6 lg:p-8 flex-1 flex flex-col">
                <span className="text-blue-600 text-[10px] uppercase font-black tracking-widest mb-2">Most Popular</span>
                <h3 className="text-lg lg:text-xl font-bold mb-2 text-slate-900">CPR / AED Certification</h3>
                <p className="text-slate-500 text-xs lg:text-sm mb-6 lg:mb-8">Adult, Child, and Infant CPR protocols + AED usage.</p>
                <div className="mt-auto flex justify-between items-center pt-4 lg:pt-6 border-t border-slate-50">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl lg:text-2xl font-black text-slate-900">$19.95</span>
                    <span className="text-slate-300 text-xs lg:text-sm line-through font-bold">$49.95</span>
                  </div>
                  <button className="bg-slate-900 text-white px-5 lg:px-6 py-2 rounded-lg font-bold text-xs lg:text-sm">Enroll</button>
                </div>
              </div>
            </div>
            
            {/* Cards 2 & 3 follow same responsive pattern */}
            <div className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-slate-100 flex flex-col transition-transform hover:-translate-y-1">
              <div className="h-40 lg:h-48">
                <img src="https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="First Aid" />
              </div>
              <div className="p-6 lg:p-8 flex-1 flex flex-col">
                <span className="text-purple-600 text-[10px] uppercase font-black tracking-widest mb-2">Standard</span>
                <h3 className="text-lg lg:text-xl font-bold mb-2 text-slate-900">First Aid Certification</h3>
                <p className="text-slate-500 text-xs lg:text-sm mb-6 lg:mb-8">Covers common injuries, burns, and emergency response.</p>
                <div className="mt-auto flex justify-between items-center pt-4 lg:pt-6 border-t border-slate-50">
                  <span className="text-xl lg:text-2xl font-black text-slate-900">$19.95</span>
                  <button className="bg-slate-900 text-white px-5 lg:px-6 py-2 rounded-lg font-bold text-xs lg:text-sm">Enroll</button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-slate-100 flex flex-col transition-transform hover:-translate-y-1">
              <div className="h-40 lg:h-48">
                <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="BLS" />
              </div>
              <div className="p-6 lg:p-8 flex-1 flex flex-col">
                <span className="text-red-600 text-[10px] uppercase font-black tracking-widest mb-2">Healthcare Pros</span>
                <h3 className="text-lg lg:text-xl font-bold mb-2 text-slate-900">Basic Life Support (BLS)</h3>
                <p className="text-slate-500 text-xs lg:text-sm mb-6 lg:mb-8">For healthcare providers. Advanced CPR techniques.</p>
                <div className="mt-auto flex justify-between items-center pt-4 lg:pt-6 border-t border-slate-50">
                  <span className="text-xl lg:text-2xl font-black text-slate-900">$34.95</span>
                  <button className="bg-slate-900 text-white px-5 lg:px-6 py-2 rounded-lg font-bold text-xs lg:text-sm">Enroll</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- READY TO GET CERTIFIED (CTA) --- */}
      <section className="bg-blue-600 py-16 lg:py-24 px-6 text-center text-white">
        <h2 className="text-3xl md:text-5xl font-black mb-6">Ready to Get Certified?</h2>
        <p className="text-blue-100 text-base md:text-lg mb-8 lg:mb-10 max-w-2xl mx-auto">Join thousands who are prepared to save a life. Start today.</p>
        <button className="w-full sm:w-auto bg-white text-blue-600 px-10 py-4 rounded-2xl font-black text-lg shadow-xl hover:-translate-y-1 transition-all">
          Get Started Now
        </button>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-white pt-16 lg:pt-20 pb-10 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-6">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              </div>
              <span className="text-xl font-bold text-slate-900">LifeSaverCert</span>
            </div>
            <p className="text-slate-500 text-sm mb-6">Accredited and trusted nationwide life-saving training.</p>
          </div>
          
          <div className="text-center sm:text-left">
            <h4 className="font-bold mb-6 text-slate-900">Courses</h4>
            <ul className="text-slate-500 text-sm space-y-3">
              <li className="hover:text-blue-600 cursor-pointer">CPR & AED</li>
              <li className="hover:text-blue-600 cursor-pointer">First Aid</li>
              <li className="hover:text-blue-600 cursor-pointer">BLS Training</li>
            </ul>
          </div>

          <div className="text-center sm:text-left">
            <h4 className="font-bold mb-6 text-slate-900">Support</h4>
            <ul className="text-slate-500 text-sm space-y-3">
              <li className="hover:text-blue-600 cursor-pointer">Help Center</li>
              <li className="hover:text-blue-600 cursor-pointer">Verify Cert</li>
              <li className="hover:text-blue-600 cursor-pointer">Contact Us</li>
            </ul>
          </div>

          <div className="text-center sm:text-left">
            <h4 className="font-bold mb-6 text-slate-900">Contact</h4>
            <ul className="text-slate-500 text-sm space-y-3">
              <li>📞 1-800-555-0123</li>
              <li>✉️ support@lifesaver.com</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center md:text-left">
          <p>© 2024 LifeSaverCert. All rights reserved.</p>
          <div className="flex gap-6 lg:gap-8">
            <span className="hover:text-blue-600 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-blue-600 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>

      <Chatbot />
    </main>
  );
}