"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const LoadingScreen = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 overflow-hidden">
            
            {/* Ambient Backlight Glows */}
            <div className="absolute w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
            <div className="absolute w-64 h-64 bg-amber-600/5 rounded-full blur-[90px] pointer-events-none" />

            <div className="relative flex flex-col items-center gap-8 z-10">
                
                {/* Multi-Ring Spinning Loader */}
                <div className="relative w-28 h-28 flex items-center justify-center">
                    
                    {/* Outer Static Track Ring */}
                    <div className="absolute inset-0 border-2 border-slate-800 rounded-full" />
                    
                    {/* Rotating Amber Gradient Ring */}
                    <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                        className="absolute inset-0 border-2 border-transparent border-t-amber-500 border-r-amber-400/40 rounded-full"
                    />

                    {/* Counter-Rotating Inner Accent Ring */}
                    <motion.div 
                        animate={{ rotate: -360 }}
                        transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                        className="absolute inset-3 border-2 border-transparent border-b-amber-500/60 rounded-full"
                    />

                    {/* Glassmorphic Core Container with Pulsing Icon */}
                    <motion.div 
                        animate={{ scale: [0.95, 1.05, 0.95] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        className="w-14 h-14 bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-700/80 flex items-center justify-center shadow-lg shadow-amber-500/10"
                    >
                        <Sparkles className="w-6 h-6 text-amber-400 fill-amber-400/20" />
                    </motion.div>
                </div>

                {/* Loading Text & Progress Bar */}
                <div className="flex flex-col items-center gap-3">
                    <motion.h2 
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        className="text-slate-200 font-bold tracking-[0.25em] text-xs uppercase"
                    >
                        Fetching Profile
                    </motion.h2>

                    {/* Infinite Progress Track */}
                    <div className="w-40 h-1 bg-slate-900 border border-slate-800 rounded-full overflow-hidden relative">
                        <motion.div 
                            animate={{ x: ["-100%", "100%"] }}
                            transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                            className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default LoadingScreen;