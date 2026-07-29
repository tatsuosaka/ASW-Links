"use client";

import Image from "next/image";
import { Skull } from "lucide-react";
import { motion } from "motion/react";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

export default function Home() {
  return (
    <main className="relative min-h-screen bg-gradient-to-b from-zinc-900 to-black text-zinc-100 flex flex-col items-center py-16 px-6 sm:px-12 font-sans selection:bg-zinc-800 overflow-hidden">
      {/* Background Floating 3D-ish Rifle */}
      <div 
        className="absolute inset-0 pointer-events-none flex items-center justify-center z-0 overflow-hidden"
      >
        <motion.div
          animate={{
            y: [-15, 15, -15],
            rotate: [-45, -40, -45]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-[800px] sm:w-[1200px] opacity-[0.04] text-white"
        >
          <svg viewBox="0 0 100 40" className="w-full h-full fill-current" preserveAspectRatio="xMidYMid meet">
            {/* Stock */}
            <path d="M 10,16 L 22,16 L 22,24 L 12,28 Z" />
            {/* Buffer Tube */}
            <rect x="22" y="18" width="8" height="3" />
            {/* Receiver */}
            <rect x="30" y="15" width="20" height="7" />
            {/* Magwell & Mag */}
            <path d="M 38,22 L 44,22 L 42,32 L 36,31 Z" />
            {/* Grip */}
            <path d="M 30,22 L 35,22 L 32,29 L 27,27 Z" />
            {/* Handguard */}
            <rect x="50" y="15.5" width="22" height="5" />
            {/* Barrel */}
            <rect x="72" y="16.5" width="12" height="2" />
            {/* Flash Hider */}
            <rect x="84" y="16" width="3" height="3" />
            {/* Scope */}
            <rect x="35" y="11" width="10" height="4" rx="1" />
            <rect x="37" y="13" width="6" height="2" />
            {/* Front Sight */}
            <path d="M 68,15.5 L 70,12 L 72,15.5 Z" />
            {/* Foregrip */}
            <path d="M 55,20.5 L 59,20.5 L 57,26 L 54,26 Z" />
          </svg>
        </motion.div>
      </div>

      <div className="relative z-10 w-full max-w-md md:max-w-4xl lg:max-w-5xl flex flex-col items-center">
        {/* Profile / Logo Section */}
        <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden border-2 border-zinc-800 bg-zinc-950 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.05)]">
          <Skull className="w-12 h-12 text-zinc-700 absolute" />
          <Image 
            src="/logo.jpeg" 
            alt="ASW Airsoft Logo" 
            fill
            className="object-cover z-10"
            unoptimized
          />
        </div>

        {/* Title & Description */}
        <h1 className="text-3xl font-bold tracking-wider uppercase mb-2">ASW Airsoft</h1>
        <p className="text-zinc-400 text-center mb-10 text-sm max-w-xs md:max-w-md md:text-base">
          Acessórios táticos e equipamentos para Airsoft. Entre em contato!
        </p>

        {/* Links Section */}
        <div className="w-full flex flex-col gap-4 md:gap-6">
          <a
            href="https://wa.me/5519994442385" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-full flex items-center p-4 md:p-6 lg:p-8 bg-zinc-900/10 backdrop-blur-sm border border-zinc-800/30 rounded-xl hover:bg-zinc-800/30 transition-all duration-300 hover:border-zinc-700 overflow-hidden shadow-lg hover:shadow-xl"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 md:w-2 bg-green-500 opacity-40 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-center justify-center w-10 h-10 md:w-14 md:h-14 rounded-full bg-zinc-800/50 group-hover:bg-green-500/10 transition-colors shrink-0">
              <WhatsAppIcon className="w-5 h-5 md:w-7 md:h-7 text-zinc-300 group-hover:text-green-400 transition-colors" />
            </div>
            <span className="flex-1 text-center font-medium md:text-lg lg:text-xl mr-10 md:mr-14 group-hover:text-white transition-colors">
              Falar com Vendedor
            </span>
          </a>

          <a
            href="https://chat.whatsapp.com/JqcoFnowG4l1Rq1THf79GW" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-full flex items-center p-4 md:p-6 lg:p-8 bg-zinc-900/10 backdrop-blur-sm border border-zinc-800/30 rounded-xl hover:bg-zinc-800/30 transition-all duration-300 hover:border-zinc-700 overflow-hidden shadow-lg hover:shadow-xl"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 md:w-2 bg-green-500 opacity-40 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-center justify-center w-10 h-10 md:w-14 md:h-14 rounded-full bg-zinc-800/50 group-hover:bg-green-500/10 transition-colors shrink-0">
              <WhatsAppIcon className="w-5 h-5 md:w-7 md:h-7 text-zinc-300 group-hover:text-green-400 transition-colors" />
            </div>
            <span className="flex-1 text-center font-medium md:text-lg lg:text-xl mr-10 md:mr-14 group-hover:text-white transition-colors">
              Grupo do WhatsApp
            </span>
          </a>

          <a
            href="https://www.instagram.com/aswairsoft/" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-full flex items-center p-4 md:p-6 lg:p-8 bg-zinc-900/10 backdrop-blur-sm border border-zinc-800/30 rounded-xl hover:bg-zinc-800/30 transition-all duration-300 hover:border-zinc-700 overflow-hidden shadow-lg hover:shadow-xl"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 md:w-2 bg-pink-500 opacity-40 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-center justify-center w-10 h-10 md:w-14 md:h-14 rounded-full bg-zinc-800/50 group-hover:bg-pink-500/10 transition-colors shrink-0">
              <InstagramIcon className="w-5 h-5 md:w-7 md:h-7 text-zinc-300 group-hover:text-pink-400 transition-colors" />
            </div>
            <span className="flex-1 text-center font-medium md:text-lg lg:text-xl mr-10 md:mr-14 group-hover:text-white transition-colors">
              Nosso Instagram
            </span>
          </a>
        </div>
        
        {/* Footer */}
        <div className="mt-16 text-zinc-600 text-xs tracking-widest uppercase">
          © {new Date().getFullYear()} ASW Airsoft
        </div>
      </div>
    </main>
  );
}
