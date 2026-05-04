"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Feather, CheckCircle, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const ownerName = "Haseeb Nazir"; 

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-slate-800 font-sans selection:bg-emerald-700 selection:text-white">
      
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23064E3B' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}>
      </div>

      {/* TOP BAR & NAVBAR (Simplified for consistency) */}
      <div className="w-full bg-emerald-950 text-emerald-100 py-1.5 text-center text-sm relative z-50 font-serif tracking-widest flex items-center justify-center gap-3">
        <Star size={12} className="text-amber-400" />
        <span>بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span>
        <Star size={12} className="text-amber-400" />
      </div>

      <nav className="relative z-40 w-full px-6 py-6">
        <div className="max-w-[1400px] mx-auto flex justify-between items-center bg-white/80 backdrop-blur-md px-8 py-4 rounded-full border border-emerald-900/10 shadow-lg">
          <Link href="/" className="text-2xl font-black tracking-tight text-emerald-950 flex items-center gap-2">
            FURQAN ANIME <span className="text-amber-500">STUDIO</span>
          </Link>
          <div className="hidden md:flex space-x-10 text-sm font-bold tracking-widest text-emerald-900 uppercase">
            <Link href="/" className="hover:text-amber-500 transition-colors">Home</Link>
            <Link href="/about" className="text-amber-600">Vision</Link>
            <Link href="/portfolio" className="hover:text-amber-500 transition-colors">Works</Link>
            <Link href="/contact" className="hover:text-amber-500 transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* HEADER SECTION */}
      <section className="relative pt-20 pb-16 px-6 z-10 text-center max-w-4xl mx-auto">
        <motion.h3 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-amber-600 font-bold tracking-[0.2em] uppercase mb-4">Our Philosophy</motion.h3>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-black text-emerald-950 leading-tight mb-6">
          Redefining <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700 italic font-serif">Entertainment.</span>
        </motion.h1>
      </section>

      {/* MAIN CONTENT (Owner & Vision) */}
      <section className="py-16 px-6 max-w-[1200px] mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="relative rounded-t-[200px] rounded-b-[40px] overflow-hidden border-8 border-white shadow-2xl h-[600px]">
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 to-transparent z-10"></div>
              <img src="/ma.jpg" alt="Owner" className="w-full h-full object-cover object-top" />
              <div className="absolute bottom-8 left-8 z-20 text-white">
                <p className="text-amber-400 font-bold tracking-widest text-sm uppercase mb-1">Founder</p>
                <h3 className="text-3xl font-black">{ownerName}</h3>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <h2 className="text-3xl font-black text-emerald-950 mb-6">Why Furqan Anime Studio?</h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              We noticed a massive gap in the industry. Muslims and families around the world love high-quality Japanese anime, but are often forced to skip scenes or compromise their values due to inappropriate content.
            </p>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Furqan Anime Studio was born to fix this. We use the exact same Sakuga techniques, breathtaking backgrounds, and cinematic storyboarding found in top Tokyo studios, but we apply a strict Halal filter to our creativity.
            </p>
            
            <div className="space-y-4">
              {[
                "No inappropriate themes or character designs.",
                "High-octane action and deep storytelling.",
                "Respecting boundaries while breaking visual limits."
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-emerald-900 font-bold">
                  <CheckCircle className="text-amber-500" size={20} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <button className="mt-10 bg-emerald-950 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-emerald-800 transition shadow-lg flex items-center gap-2">
              Join Our Journey <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}