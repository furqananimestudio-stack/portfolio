"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Play } from "lucide-react";

export default function PortfolioPage() {
  const works = [
    { title: "The Desert Warrior", category: "Action Sakuga", img: "https://images.unsplash.com/photo-1541562232579-51fca3bb2732?q=80&w=800&auto=format&fit=crop" },
    { title: "Echoes of the Past", category: "Storyboarding", img: "https://images.unsplash.com/photo-1620336655055-088d06e36bf0?q=80&w=800&auto=format&fit=crop" },
    { title: "Blade of Faith", category: "Character Design", img: "https://images.unsplash.com/photo-1614583224978-f05ce51ef5fa?q=80&w=800&auto=format&fit=crop" },
    { title: "Silent Mountains", category: "Background Art", img: "https://images.unsplash.com/photo-1513511952528-662589f81665?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-slate-800 font-sans selection:bg-emerald-700 selection:text-white">
      
      {/* TOP BAR & NAVBAR */}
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
            <Link href="/about" className="hover:text-amber-500 transition-colors">Vision</Link>
            <Link href="/portfolio" className="text-amber-600">Works</Link>
            <Link href="/contact" className="hover:text-amber-500 transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* HEADER */}
      <section className="pt-16 pb-12 px-6 text-center z-10 relative">
        <h3 className="text-amber-600 font-bold tracking-[0.2em] uppercase mb-4">Halal Showcase</h3>
        <h1 className="text-5xl md:text-6xl font-black text-emerald-950 mb-4">Visual Masterpieces.</h1>
        <p className="text-slate-600 max-w-xl mx-auto text-lg">Experience our industry-leading animation quality, crafted with pure intentions.</p>
      </section>

      {/* PORTFOLIO GRID */}
      <section className="px-6 pb-24 max-w-[1400px] mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-10">
          {works.map((work, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative h-[400px] rounded-[40px] overflow-hidden shadow-xl mb-6">
                <div className="absolute inset-0 bg-emerald-950/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img src={work.img} alt={work.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                
                {/* Play Button Hover Effect */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                  <div className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center text-white shadow-[0_0_30px_rgba(245,158,11,0.6)] transform scale-50 group-hover:scale-100 transition-transform duration-500">
                    <Play fill="currentColor" size={30} className="ml-2" />
                  </div>
                </div>
              </div>
              <div className="px-4">
                <p className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-1">{work.category}</p>
                <h3 className="text-2xl font-black text-emerald-950 group-hover:text-emerald-700 transition-colors">{work.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}