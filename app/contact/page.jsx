"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Mail, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-[#FAFAFA] min-h-screen text-slate-800 font-sans selection:bg-emerald-700 selection:text-white relative">
      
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
            <Link href="/portfolio" className="hover:text-amber-500 transition-colors">Works</Link>
            <Link href="/contact" className="text-amber-600">Contact</Link>
          </div>
        </div>
      </nav>

      {/* CONTACT SECTION */}
      <section className="py-20 px-6 max-w-[1200px] mx-auto z-10 relative">
        <div className="text-center mb-16">
          <h3 className="text-amber-600 font-bold tracking-[0.2em] uppercase mb-4">Start a Project</h3>
          <h1 className="text-5xl md:text-6xl font-black text-emerald-950 mb-4">Let's Create Together.</h1>
          <p className="text-slate-600 max-w-xl mx-auto text-lg">Reach out to us to discuss your anime project, character design, or storyboarding needs.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 bg-white rounded-[40px] shadow-2xl overflow-hidden border border-emerald-50 p-2">
          
          {/* Info Panel */}
          <div className="bg-emerald-950 text-white rounded-[32px] p-10 flex flex-col justify-between relative overflow-hidden">
            {/* Islamic Arch overlay in corner */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 border-4 border-amber-500/20 rounded-full"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl font-black mb-2">Contact Info</h3>
              <p className="text-emerald-200/70 mb-10">We reply within 24 hours.</p>

              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-900 flex items-center justify-center text-amber-400">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-emerald-200/70">Email Us</p>
                    <p className="font-bold">salam@furqanstudio.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-900 flex items-center justify-center text-amber-400">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-emerald-200/70">Studio Location</p>
                    <p className="font-bold">Global / Remote</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 p-10">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-emerald-950 mb-2 uppercase tracking-widest">Your Name</label>
                  <input type="text" className="w-full px-4 py-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-emerald-950 mb-2 uppercase tracking-widest">Your Email</label>
                  <input type="email" className="w-full px-4 py-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="john@example.com" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-emerald-950 mb-2 uppercase tracking-widest">Project Details</label>
                <textarea rows="5" className="w-full px-4 py-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all" placeholder="Tell us about your halal anime project..."></textarea>
              </div>

              <button type="button" className="bg-emerald-950 hover:bg-emerald-800 text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest transition-all shadow-lg flex items-center gap-3">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}