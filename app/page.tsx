"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#003366] overflow-hidden">
      
      {/* 1. طبقة الألوان المتدرجة (Gradient Background) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#1e4d50] via-[#003366] to-[#001a33]"></div>

      {/* 2. الخلفية الماطية - إبراز الـ RQ (Pattern Overlay) */}
      <div 
        className="absolute inset-0 z-10 opacity-[0.25] mix-blend-overlay pointer-events-none"
        style={{ 
          backgroundImage: "url('/pattern.png')", 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      ></div>

      {/* 3. الهيدر (Website Header) */}
      <header className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-lg border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-10">
          <img src="/logo.png" alt="RevealIQ" className="h-10 w-auto cursor-pointer" />
          <nav className="hidden md:flex gap-8 text-white/80 font-medium text-xs tracking-[0.2em]">
            <a href="#" className="hover:text-[#84cc16] transition">HOME</a>
            <a href="#" className="hover:text-[#84cc16] transition">ABOUT</a>
            <a href="#" className="hover:text-[#84cc16] transition">SOLUTIONS</a>
            <a href="#" className="hover:text-[#84cc16] transition">CONTACT</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-white text-xs font-bold cursor-pointer">EN | AR</span>
          <button className="bg-white text-[#003366] px-6 py-2 rounded-full font-bold text-xs hover:bg-[#84cc16] transition">
            GET STARTED
          </button>
        </div>
      </header>

      {/* 4. قسم البطولة (Hero Section) مع حركات الظهور */}
      <section className="relative z-20 h-screen flex flex-col items-center justify-center text-center px-6">
        
        {/* العنوان الرئيسي مع تأثير Reveal */}
        <motion.h1 
          initial={{ opacity: 0, y: 50, filter: "blur(15px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-6xl md:text-9xl font-black text-white tracking-tighter leading-none"
          style={{ fontFamily: 'serif' }} // سيتم تفعيل Sabon Next LT عند ربطه
        >
          REVEAL<span className="text-[#84cc16]">IQ</span>
        </motion.h1>

        {/* النص الفرعي يظهر بتلاشي */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-8 text-xl md:text-2xl text-white/70 font-light tracking-[0.3em] uppercase max-w-4xl"
        >
          Revealing Human Potential
        </motion.p>

        {/* خط ديكوري يتحرك من المنتصف */}
        <motion.div 
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "120px", opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="h-[2px] bg-[#84cc16] my-10"
        ></motion.div>

        {/* الزر الرئيسي */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <button className="group relative px-12 py-4 bg-transparent border border-white/30 text-white font-bold tracking-widest overflow-hidden transition-all hover:border-[#84cc16]">
            <span className="relative z-10 group-hover:text-[#003366] transition-colors duration-300">EXPLORE THE PLATFORM</span>
            <div className="absolute inset-0 bg-[#84cc16] translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300"></div>
          </button>
        </motion.div>

      </section>

      {/* 5. تذييل الصفحة الصغير */}
      <footer className="absolute bottom-10 w-full z-20 text-center">
        <p className="text-white/20 text-[10px] tracking-[0.5em] uppercase">
          Proprietary Intelligence Platform © 2026
        </p>
      </footer>

    </main>
  );
}