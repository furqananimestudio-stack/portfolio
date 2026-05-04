"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, Search, Clock, CheckCircle, PenTool, Film, MonitorPlay } from "lucide-react";

export default function ProjectsTrackerPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock Data for Future/Current Projects Tracker
  const projects = [
    {
      id: "FRN-101",
      name: "The Desert Warrior - Episode 1",
      client: "Halal Creatives",
      progress: 75,
      status: "In Progress",
      currentPhase: "Sakuga Animation",
      eta: "Nov 2024 (Insha'Allah)",
    },
    {
      id: "FRN-102",
      name: "Echoes of the Past (Short Film)",
      client: "Independent Creator",
      progress: 40,
      status: "In Progress",
      currentPhase: "Storyboarding",
      eta: "Jan 2025 (Insha'Allah)",
    },
    {
      id: "FRN-103",
      name: "Blade of Faith - Trailer",
      client: "Studio 313",
      progress: 10,
      status: "Just Started",
      currentPhase: "Character Design & Planning",
      eta: "March 2025 (Insha'Allah)",
    },
    {
      id: "FRN-099",
      name: "Silent Mountains - Promo",
      client: "Global Dawah",
      progress: 100,
      status: "Completed",
      currentPhase: "Delivered (Alhamdulillah)",
      eta: "Completed",
    }
  ];

  const filteredProjects = projects.filter(p => 
    p.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-slate-800 font-sans selection:bg-emerald-700 selection:text-white relative">
      
      {/* Background Islamic Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23064E3B' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}>
      </div>

      {/* TOP BAR & NAVBAR */}
      <div className="w-full bg-emerald-950 text-emerald-100 py-1.5 text-center text-sm relative z-50 font-serif tracking-widest flex items-center justify-center gap-3">
        <Star size={12} className="text-amber-400" />
        <span>بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span>
        <Star size={12} className="text-amber-400" />
      </div>

      <nav className="relative z-40 w-full px-6 py-6">
        <div className="max-w-[1400px] mx-auto flex justify-between items-center bg-white/80 backdrop-blur-md px-8 py-4 rounded-full border border-emerald-900/10 shadow-lg">
          <Link href="/" className="text-2xl font-black tracking-tight text-emerald-950 flex items-center gap-2">
            FURAN <span className="text-amber-500">STUDIO</span>
          </Link>
          <div className="hidden md:flex space-x-8 text-sm font-bold tracking-widest text-emerald-900 uppercase">
            <Link href="/" className="hover:text-amber-500 transition-colors">Home</Link>
            <Link href="/about" className="hover:text-amber-500 transition-colors">Vision</Link>
            <Link href="/portfolio" className="hover:text-amber-500 transition-colors">Works</Link>
            {/* New Tab Added Here */}
            <Link href="/projects" className="text-amber-600">Tracker</Link>
            <Link href="/contact" className="hover:text-amber-500 transition-colors">Contact</Link>
          </div>
        </div>
      </nav>

      {/* HEADER & SEARCH */}
      <section className="pt-16 pb-12 px-6 text-center z-10 relative max-w-3xl mx-auto">
        <h3 className="text-amber-600 font-bold tracking-[0.2em] uppercase mb-4">Transparency & Trust</h3>
        <h1 className="text-5xl md:text-6xl font-black text-emerald-950 mb-6">Project Tracker.</h1>
        <p className="text-slate-600 mb-10 text-lg">
          Track the journey of your project from pure intentions to visual masterpieces. Enter your Project ID to check live progress.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto">
          <input 
            type="text" 
            placeholder="Enter Project ID (e.g. FRN-101)" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-14 pr-6 py-4 rounded-full bg-white border-2 border-emerald-100 focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20 transition-all text-emerald-950 font-bold tracking-widest uppercase shadow-lg shadow-emerald-900/5"
          />
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-amber-500" size={20} />
        </div>
      </section>

      {/* TRACKER LIST SECTION */}
      <section className="px-6 pb-32 max-w-[1000px] mx-auto relative z-10">
        <div className="space-y-8">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-[32px] p-8 border border-emerald-50 shadow-xl shadow-emerald-900/5 relative overflow-hidden"
              >
                {/* Decorative Arch/Shape in background */}
                {project.progress === 100 && (
                  <div className="absolute -right-10 -top-10 w-40 h-40 bg-emerald-50 rounded-full opacity-50 z-0"></div>
                )}

                <div className="relative z-10">
                  {/* Top Header of Card */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full tracking-widest uppercase">
                          {project.id}
                        </span>
                        {project.progress === 100 ? (
                          <span className="flex items-center gap-1 text-emerald-600 text-sm font-bold uppercase tracking-widest">
                            <CheckCircle size={14} /> Completed
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-amber-600 text-sm font-bold uppercase tracking-widest">
                            <Clock size={14} /> {project.status}
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl font-black text-emerald-950">{project.name}</h3>
                      <p className="text-slate-500 text-sm mt-1">Client: <span className="font-semibold">{project.client}</span></p>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Current Phase</p>
                      <p className="text-lg font-bold text-emerald-900">{project.currentPhase}</p>
                    </div>
                  </div>

                  {/* Progress Bar Area */}
                  <div className="mt-8">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    {/* The Bar */}
                    <div className="w-full h-3 bg-emerald-50 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${project.progress}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className={`h-full rounded-full relative ${project.progress === 100 ? 'bg-emerald-500' : 'bg-gradient-to-r from-amber-400 to-amber-500'}`}
                      >
                        {/* Shimmer effect for active progress */}
                        {project.progress < 100 && (
                          <div className="absolute top-0 left-0 right-0 bottom-0 bg-white/20 animate-pulse"></div>
                        )}
                      </motion.div>
                    </div>
                  </div>

                  {/* Visual Timeline Icons */}
                  <div className="grid grid-cols-4 gap-2 mt-6 relative">
                    {/* Background line for timeline */}
                    <div className="absolute top-1/2 left-0 w-full h-[2px] bg-emerald-50 -translate-y-1/2 z-0"></div>
                    
                    {/* Step 1 */}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-md transition-colors ${project.progress >= 10 ? 'bg-amber-500 text-white' : 'bg-emerald-50 text-emerald-200'}`}>
                        <PenTool size={16} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center">Planning</span>
                    </div>
                    {/* Step 2 */}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-md transition-colors ${project.progress >= 40 ? 'bg-amber-500 text-white' : 'bg-emerald-50 text-emerald-200'}`}>
                        <Film size={16} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center">Storyboard</span>
                    </div>
                    {/* Step 3 */}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-md transition-colors ${project.progress >= 75 ? 'bg-amber-500 text-white' : 'bg-emerald-50 text-emerald-200'}`}>
                        <MonitorPlay size={16} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center">Animation</span>
                    </div>
                    {/* Step 4 */}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-md transition-colors ${project.progress >= 100 ? 'bg-emerald-500 text-white' : 'bg-emerald-50 text-emerald-200'}`}>
                        <CheckCircle size={16} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center">Delivery</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-emerald-50 flex justify-between items-center text-sm font-bold tracking-widest text-emerald-900">
                    <span>Estimated Delivery:</span>
                    <span>{project.eta}</span>
                  </div>

                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20">
              <p className="text-slate-400 text-lg font-bold tracking-widest uppercase">No Project Found matching your ID.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}