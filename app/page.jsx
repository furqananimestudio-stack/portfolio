"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play, ArrowRight, Feather, Star, Sparkles, Moon } from "lucide-react";
import { FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function HomePage() {
  const ownerName = " Haseeb Nazir "; 

  return (
    // Radiant Light Theme with Emerald & Gold Accents
    <div className="bg-[#FAFAFA] min-h-screen text-slate-800 font-sans selection:bg-emerald-700 selection:text-white overflow-hidden relative">
      
      {/* ================= ISLAMIC GEOMETRIC BACKGROUND ================= */}
      {/* Subtle mandala/geometric pattern overlay */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23064E3B' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}>
      </div>

      {/* ================= TOP BAR (Bismillah) ================= */}
      <div className="w-full bg-emerald-950 text-emerald-100 py-1.5 text-center text-sm relative z-50 font-serif tracking-widest flex items-center justify-center gap-3">
        <Star size={12} className="text-amber-400" />
        <span>بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span>
        <Star size={12} className="text-amber-400" />
      </div>

      {/* ================= NAVBAR ================= */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 0.8 }}
        className="relative z-40 w-full px-6 py-6"
      >
        <div className="max-w-[1400px] mx-auto flex justify-between items-center bg-white/80 backdrop-blur-md px-8 py-4 rounded-full border border-emerald-900/10 shadow-lg shadow-emerald-900/5">
          <Link href="/" className="text-2xl font-black tracking-tight text-emerald-950 flex items-center gap-2">
            FURQAN ANIME <span className="text-amber-500">STUDIO</span>
          </Link>
          <div className="hidden md:flex space-x-10 text-sm font-bold tracking-widest text-emerald-900 uppercase">
            <Link href="/" className="text-amber-600">Home</Link>
            <Link href="/about" className="hover:text-amber-500 transition-colors">Vision</Link>
            <Link href="/portfolio" className="hover:text-amber-500 transition-colors">Works</Link>
            <Link href="/contact" className="hover:text-amber-500 transition-colors">Contact</Link>
          </div>
          <button className="bg-emerald-900 hover:bg-emerald-800 text-white px-8 py-3 rounded-full text-sm font-bold tracking-widest uppercase transition-all shadow-md flex items-center gap-2">
            Join Us <Feather size={16} />
          </button>
        </div>
      </motion.nav>

      {/* ================= HERO SECTION (Light meets Dark & Arches) ================= */}
      <section className="relative pt-20 pb-32 px-6 lg:px-20 max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-16 z-10">
        
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 font-bold text-sm mb-8 border border-emerald-200 uppercase tracking-widest"
          >
            <Moon size={16} className="text-amber-500" /> Halal & Ethical Anime Production
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl font-black text-emerald-950 leading-[1.1] mb-6"
          >
            Crafting Epic Stories with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700 font-serif italic">
              Pure Intentions.
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-slate-600 text-lg md:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
            Furqan Anime Studio brings Japanese-tier sakuga animation (Shonen style) to life, deeply rooted in Islamic values. We create breathtaking visuals without compromising on modesty and Islamic values.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          >
            <button className="flex items-center gap-2 bg-gradient-to-r from-emerald-900 to-emerald-800 text-white px-8 py-4 rounded-full font-bold text-lg transition-all w-full sm:w-auto justify-center shadow-xl shadow-emerald-900/20 hover:shadow-amber-500/20 border border-emerald-700">
              Explore Our Art
            </button>
            <button className="flex items-center gap-3 bg-white text-emerald-950 px-8 py-4 rounded-full font-bold text-lg transition-all w-full sm:w-auto justify-center shadow-md border border-emerald-100 hover:border-amber-400 group">
              <span className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <Play fill="currentColor" size={16} />
              </span>
              Watch Showreel
            </button>
          </motion.div>
        </div>

        {/* Right Image (Islamic Arch Shape) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: "easeOut" }}
          className="flex-1 relative w-full max-w-md lg:max-w-none flex justify-center"
        >
          {/* Decorative Gold Arch Background */}
          <div className="absolute inset-0 bg-gradient-to-t from-amber-200 to-amber-50 transform scale-105 rounded-t-[200px] rounded-b-[40px] -z-10 translate-y-4"></div>
          
          {/* Main Image with Arch Path */}
          <div className="relative overflow-hidden rounded-t-[200px] rounded-b-[40px] border-8 border-white shadow-2xl h-[600px] w-full lg:w-[450px]">
            {/* Overlay for cinematic lighting */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-950/60 z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1541562232579-51fca3bb2732?q=80&w=800&auto=format&fit=crop" 
              alt="Halal Anime Art" 
              className="w-full h-full object-cover"
            />
            {/* Floating Tag inside image */}
            <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center">
               <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full text-sm font-bold text-emerald-950 shadow-lg flex items-center gap-2">
                 <Sparkles className="text-amber-500" size={18} /> Barakah in Creativity
               </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= MARQUEE ================= */}
      <div className="bg-emerald-950 text-emerald-50 py-5 overflow-hidden flex whitespace-nowrap border-y-4 border-amber-500">
        <motion.div 
          animate={{ x: [0, -1000] }} 
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="text-lg font-bold tracking-[0.2em] uppercase flex gap-12 items-center"
        >
          <span>✦ PURE ANIMATION</span>
          <span>✦ MODEST CHARACTER DESIGN</span>
          <span>✦ ETHICAL STORYTELLING</span>
          <span>✦ HIGH-TIER SAKUGA</span>
          <span>✦ ISLAMIC VALUES</span>
          <span>✦ PURE ANIMATION</span>
          <span>✦ MODEST CHARACTER DESIGN</span>
          <span>✦ ETHICAL STORYTELLING</span>
          <span>✦ HIGH-TIER SAKUGA</span>
        </motion.div>
      </div>

      {/* ================= OWNER / VISION SECTION ================= */}
      <section className="py-24 bg-white relative z-10">
        <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
            className="order-2 lg:order-1 relative"
          >
            {/* Elegant multi-layered image container */}
            <div className="relative">
              <div className="absolute inset-0 border-2 border-amber-400 rounded-3xl translate-x-6 translate-y-6"></div>
              <img 
                src="https://images.unsplash.com/photo-1620336655055-088d06e36bf0?q=80&w=800&auto=format&fit=crop" 
                alt="Studio Owner Vision" 
                className="relative rounded-3xl shadow-xl object-cover h-[500px] w-full z-10"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h3 className="text-amber-600 font-bold tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
              <Star size={18} /> Our Philosophy
            </h3>
            <h2 className="text-4xl md:text-5xl font-black text-emerald-950 mb-8 leading-tight">
              Guided by Faith, <br /> Driven by <span className="text-amber-500 font-serif italic">Art.</span>
            </h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                Founded by <strong className="text-emerald-900">{ownerName}</strong>, Furqan Anime Studio is built on a revolutionary idea: 
                <span className="italic"> "Entertainment should inspire, not corrupt."</span>
              </p>
              <p>
                We merge the breathtaking quality of Japanese anime (think epic action and deep world-building) with boundaries set by Islamic principles. No inappropriate content, no compromises—just pure, high-octane storytelling that Muslim families and global audiences can enjoy with pride.
              </p>
            </div>
            <Link href="/about" className="mt-10 inline-flex items-center gap-3 text-emerald-900 font-bold uppercase tracking-widest text-sm hover:text-amber-600 transition-colors group pb-2 border-b-2 border-emerald-900 hover:border-amber-600">
              Read The Full Story <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="py-32 bg-emerald-50 relative z-10">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-20">
            <h3 className="text-amber-600 font-bold tracking-[0.2em] uppercase mb-4">What We Do</h3>
            <h2 className="text-4xl md:text-5xl font-black text-emerald-950">Halal Creative Arsenal</h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">Providing end-to-end animation services that respect boundaries while delivering absolute visual perfection.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Halal 2D Animation", desc: "Fluid, high-impact sakuga animation tailored for epic action and emotional depth, completely free from inappropriate themes." },
              { title: "Modest Character Design", desc: "Designing iconic, visually striking characters that adhere to modest guidelines without losing their 'cool' factor." },
              { title: "Ethical Storyboarding", desc: "Cinematic camera angles and script visualization focused on pure, meaningful storytelling." }
            ].map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-t-full rounded-b-3xl p-10 pt-20 text-center border border-emerald-100 shadow-xl shadow-emerald-900/5 hover:-translate-y-2 transition-transform duration-500 relative group"
              >
                {/* Top Geometric Motif */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center border border-amber-200 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-500 text-amber-600">
                  <Star size={24} />
                </div>
                
                <h3 className="text-2xl font-black text-emerald-950 mb-4 mt-4 group-hover:text-amber-600 transition-colors">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-emerald-950 pt-20 pb-10 px-6 relative overflow-hidden">
        {/* Footer Islamic Pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2.5L22.5 11 25 13.5V16h20v2H25v2.5L22.5 23 20 20.5z' fill='%23FFFFFF' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")` }}>
        </div>

        <div className="max-w-[1400px] mx-auto relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <Link href="/" className="text-3xl font-black tracking-tight text-white mb-4 block">
                FURQAN ANIME <span className="text-amber-500">STUDIO</span>
              </Link>
              <p className="text-emerald-100/70 max-w-sm">
                Redefining the anime industry with world-class art and unwavering Islamic values. Purity in every frame.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold tracking-widest uppercase mb-6">Quick Links</h4>
              <div className="flex flex-col space-y-3 text-emerald-100/70">
                <Link href="/" className="hover:text-amber-400 transition-colors">Home</Link>
                <Link href="/about" className="hover:text-amber-400 transition-colors">Our Vision</Link>
                <Link href="/portfolio" className="hover:text-amber-400 transition-colors">Showcase</Link>
                <Link href="/contact" className="hover:text-amber-400 transition-colors">Get in Touch</Link>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold tracking-widest uppercase mb-6">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-100 hover:bg-amber-500 hover:text-white transition-colors">
                  <FaInstagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-100 hover:bg-amber-500 hover:text-white transition-colors">
                  <FaTwitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-emerald-900 flex items-center justify-center text-emerald-100 hover:bg-amber-500 hover:text-white transition-colors">
                  <FaYoutube size={18} />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-emerald-900/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold tracking-widest text-emerald-200/50 uppercase">
            <p>&copy; {new Date().getFullYear()} Furqan Anime Studio. All Rights Reserved.</p>
            <p>Founder: <span className="text-white">{ownerName}</span></p>
          </div>
        </div>
      </footer>
    </div>
  );
}