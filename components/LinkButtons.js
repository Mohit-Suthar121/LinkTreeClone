"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const LinkButtons = ({ linkText, linkUrl,logo }) => {
    // Standardize URL formatting safely
    const formattedUrl = linkUrl
        ? (!linkUrl.startsWith("http://") && !linkUrl.startsWith("https://") ? `https://${linkUrl}` : linkUrl)
        : "#";

    return (
        <a
            href={formattedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full group/btn text-decoration-none"
        >
            <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="relative w-full h-14 px-5 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-500/50 flex justify-between items-center transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-amber-500/10 overflow-hidden"
            >
                {/* Subtle Hover Gradient Fill */}
                <div className="absolute inset-0 bg-linear-to-r from-amber-500/0 via-amber-500/5 to-amber-500/0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="flex gap-3 items-center">
                    <div className="logo flex justify-center items-center">{logo}</div>
                    {/* Button Text */}
                    <span className="text-base font-semibold text-slate-200 group-hover/btn:text-amber-400 transition-colors duration-200 truncate pr-4 flex items-center">
                        {linkText || "Untitled Link"}
                    </span>
                </div>

                {/* Arrow Icon Indicator */}
                <div className="w-8 h-8 rounded-xl bg-slate-900/60 border border-slate-700/50 group-hover/btn:border-amber-500/30 group-hover/btn:bg-amber-500 group-hover/btn:text-slate-950 flex justify-center items-center text-slate-400 transition-all duration-300 shrink-0">
                    <ExternalLink className="w-4 h-4 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                </div>
            </motion.div>
        </a>
    );
};

export default LinkButtons;