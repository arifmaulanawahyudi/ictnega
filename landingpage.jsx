"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Cpu, 
  Sparkles, 
  ArrowRight, 
  Terminal, 
  ShieldCheck, 
  Zap, 
  Activity, 
  ChevronRight,
  BookOpen,
  Users,
  Globe2,
  CheckCircle2,
  GraduationCap,
  ArrowUpRight
} from "lucide-react";

export default function HeroSection() {
  const highlights = [
    {
      title: "Kurikulum Berbasis Industri",
      description: "Siswa belajar langsung dengan pendekatan project-based learning yang relevan dengan kebutuhan dunia kerja.",
      icon: BookOpen,
    },
    {
      title: "Mentor Profesional",
      description: "Didampingi instruktur berpengalaman dari bidang AI, cloud, dan keamanan siber.",
      icon: Users,
    },
    {
      title: "Jaringan Global",
      description: "Terhubung dengan ekosistem teknologi yang membuka peluang kolaborasi dan karier internasional.",
      icon: Globe2,
    },
  ];

  const curriculumItems = [
    "Machine Learning & AI Ethics",
    "Cloud Architecture & DevOps",
    "Cyber Security & Networking",
    "Data Analytics & Automation",
  ];

  // Variant Animasi Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <>
    <section className="relative min-h-screen w-full bg-[#0b0f17] text-slate-100 overflow-hidden flex flex-col justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      {/* Background Grid Accent & Neon Glow Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293715_1px,transparent_1px),linear-gradient(to_bottom,#1f293715_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* KOLOM KIRI: Teks Utama & Call To Action */}
          <motion.div 
            className="lg:col-span-7 space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Live Status Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.15)]">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                <span className="text-xs font-semibold text-cyan-300 tracking-wide uppercase">
                  Pusat Keunggulan AI & ICT
                </span>
                <span className="text-slate-600">|</span>
                <span className="text-xs text-slate-400">SMK Negeri 1 Gedangan</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                Akselerasi Masa Depan dengan{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(0,240,255,0.3)]">
                  Artificial Intelligence
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
                Mencetak talenta digital berstandar global melalui kurikulum berbasis <span className="text-cyan-300 font-medium">Machine Learning</span>, <span className="text-purple-300 font-medium">Cloud Architecture</span>, dan <span className="text-cyan-300 font-medium">Cyber Security</span>.
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#pendaftaran"
                className="group relative inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Daftar Akselerasi 2026</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#kurikulum"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-300 bg-slate-900/60 border border-slate-700/80 hover:border-cyan-500/50 hover:text-white backdrop-blur-md transition-all duration-300"
              >
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Eksplorasi Kurikulum AI</span>
              </a>
            </motion.div>

            {/* Statistik Ringkas */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80"
            >
              <div>
                <div className="text-2xl lg:text-3xl font-black text-white flex items-center gap-1">
                  98<span className="text-cyan-400 text-lg">%</span>
                </div>
                <div className="text-xs text-slate-400 mt-1">Serapan Industri DUDI</div>
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-black text-white flex items-center gap-1">
                  15<span className="text-purple-400 text-lg">+</span>
                </div>
                <div className="text-xs text-slate-400 mt-1">Project AI Siswa / Thn</div>
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-black text-white flex items-center gap-1">
                  4.0<span className="text-emerald-400 text-xs ml-1 font-semibold">Tier</span>
                </div>
                <div className="text-xs text-slate-400 mt-1">Lab Standar Industri</div>
              </div>
            </motion.div>
          </motion.div>

          {/* KOLOM KANAN: Futuristic Interactive AI Visual Dashboard */}
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Glowing Border Card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur-lg opacity-30 animate-pulse" />
            
            <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl p-6 shadow-2xl overflow-hidden">
              
              {/* Terminal Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs font-mono text-slate-500 ml-2">ict-core-v4.2.0.sh</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50">
                  SYSTEM ACTIVE
                </span>
              </div>

              {/* Terminal / Code Box */}
              <div className="bg-slate-950/80 rounded-lg p-4 font-mono text-xs text-slate-300 space-y-2 border border-slate-800/60 mb-5">
                <div className="flex items-center gap-2 text-cyan-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>// Model Training: Neural Network SMKN 1 Gedangan</span>
                </div>
                <p className="text-slate-400">
                  <span className="text-purple-400">import</span> TensorFlow <span className="text-purple-400">as</span> tf
                </p>
                <p className="text-slate-400">
                  model = tf.keras.models.Sequential([ ... ])
                </p>
                <div className="pt-2 text-emerald-400 flex items-center justify-between text-[11px]">
                  <span>[INFO] Accuracy Rate:</span>
                  <span className="font-bold">99.4% (Optimized)</span>
                </div>
              </div>

              {/* Status Nodes */}
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-slate-800/40 border border-slate-700/50 flex items-center justify-between hover:border-cyan-500/40 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-md bg-cyan-500/10 text-cyan-400">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-200">AI & Data Science Lab</div>
                      <div className="text-[10px] text-slate-400">High-Performance Computing GPU</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/50 px-2 py-1 rounded">
                    Ready
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-slate-800/40 border border-slate-700/50 flex items-center justify-between hover:border-purple-500/40 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-md bg-purple-500/10 text-purple-400">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-200">Cyber Security Node</div>
                      <div className="text-[10px] text-slate-400">Penetration Testing & Defense</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold text-purple-400 bg-purple-950/50 px-2 py-1 rounded">
                    Secured
                  </span>
                </div>
              </div>

              {/* Widget Footer */}
              <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400">Status Kurikulum 2026:</span>
                <a href="#lab" className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1 group">
                  Eksplor Fasilitas
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>

    <section id="tentang" className="bg-slate-950/90 px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-300">
            <GraduationCap className="h-4 w-4" />
            Tentang Program Akselerasi
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Menyiapkan siswa menjadi pembangun solusi digital masa depan.
          </h2>
          <p className="max-w-2xl text-lg text-slate-400 leading-relaxed">
            Program ini menggabungkan pembelajaran teknologi, praktik nyata, dan dukungan mentor untuk menghasilkan lulusan yang siap bersaing di industri global.
          </p>
        </div>

        <div className="grid gap-4">
          {highlights.map(({ title, description, icon: Icon }) => (
            <div key={title} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg shadow-black/20">
              <div className="mb-3 inline-flex rounded-xl bg-cyan-500/10 p-2 text-cyan-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="kurikulum" className="bg-[#080b12] px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-cyan-950/20 sm:p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Kurikulum Unggulan</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Fokus pada kompetensi yang paling dicari industri saat ini.
            </h2>
          </div>
          <a href="#pendaftaran" className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200">
            Lihat jadwal pendaftaran
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {curriculumItems.map((item) => (
            <div key={item} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
              <div className="mb-4 inline-flex rounded-lg bg-emerald-500/10 p-2 text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <p className="text-sm font-medium text-slate-200">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="pendaftaran" className="bg-slate-950 px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-purple-500/10 p-8 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Pendaftaran Dibuka</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Siap menjadi bagian dari generasi AI dan teknologi masa depan?
            </h2>
            <p className="mt-3 text-lg text-slate-300">
              Daftar sekarang dan bangun portofolio digital Anda bersama SMK Negeri 1 Gedangan.
            </p>
          </div>
          <a href="mailto:info@smkgedangan.sch.id" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:scale-[1.02]">
            Hubungi Panitia
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>

    <footer className="border-t border-slate-800 bg-[#06080f] px-4 py-6 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
      © 2026 SMK Negeri 1 Gedangan · Pusat Keunggulan AI & ICT
    </footer>
    </>
  );
}