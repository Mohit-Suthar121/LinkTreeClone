"use client"
import React, { useEffect, useState, use } from 'react';
import Image from 'next/image';
import LinkButtons from '../../components/LinkButtons';
import LoadingScreen from '../../components/LoadingScreen';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Copy, Sparkles, Check } from 'lucide-react';

import {
    FaInstagram,
    FaYoutube,
    FaGithub,
    FaLinkedin,
    FaXTwitter,
    FaDiscord,
    FaReddit,
    FaDev,
    FaMedium,
    FaStackOverflow,
    FaNpm,
    FaProductHunt,
    FaGitlab,
    FaCodepen
} from "react-icons/fa6";

import {
    SiLeetcode,
    SiCodeforces,
    SiCodechef,
    SiHackerrank,
    SiGeeksforgeeks,
    SiCodingninjas,
    SiHackerearth,
    SiKaggle,
    SiHashnode,
    SiReplit,
    SiCodesandbox,
    SiTopcoder,
    SiGitea
} from "react-icons/si";
import { IoMdClose } from "react-icons/io";
import { MdDone } from "react-icons/md";

const PLATFORMS = [
    {
        name: "Instagram",
        icon: <FaInstagram color="#E1306C" />
    },
    {
        name: "YouTube",
        icon: <FaYoutube color="#FF0000" />
    },
    {
        name: "GitHub",
        icon: <FaGithub color="#FFFFFF" />
    },
    {
        name: "LinkedIn",
        icon: <FaLinkedin color="#0A66C2" />
    },
    {
        name: "X",
        icon: <FaXTwitter color="#FFFFFF" />
    },
    {
        name: "Discord",
        icon: <FaDiscord color="#5865F2" />
    },
    {
        name: "Reddit",
        icon: <FaReddit color="#FF4500" />
    },
    {
        name: "LeetCode",
        icon: <SiLeetcode color="#FFA116" />
    },
    {
        name: "Codeforces",
        icon: <SiCodeforces color="#FFFFFF" />
    },
    {
        name: "CodeChef",
        icon: <SiCodechef color="#5B4638" />
    },
    {
        name: "HackerRank",
        icon: <SiHackerrank color="#00EA64" />
    },
    {
        name: "GeeksforGeeks",
        icon: <SiGeeksforgeeks color="#2F8D46" />
    },
    {
        name: "Coding Ninjas",
        icon: <SiCodingninjas color="#DD6620" />
    },
    {
        name: "HackerEarth",
        icon: <SiHackerearth color="#2C3454" />
    },
    {
        name: "Kaggle",
        icon: <SiKaggle color="#20BEFF" />
    },
    {
        name: "Dev.to",
        icon: <FaDev color="#FFFFFF" />
    },
    {
        name: "Hashnode",
        icon: <SiHashnode color="#2962FF" />
    },
    {
        name: "Medium",
        icon: <FaMedium color="#FFFFFF" />
    },
    {
        name: "Stack Overflow",
        icon: <FaStackOverflow color="#F48024" />
    },
    {
        name: "npm",
        icon: <FaNpm color="#CB3837" />
    },
    {
        name: "Product Hunt",
        icon: <FaProductHunt color="#DA552F" />
    },
    {
        name: "GitLab",
        icon: <FaGitlab color="#FC6D26" />
    },
    {
        name: "Gitea",
        icon: <SiGitea color="#609926" />
    },
    {
        name: "CodePen",
        icon: <FaCodepen color="#FFFFFF" />
    },
    {
        name: "Replit",
        icon: <SiReplit color="#F26207" />
    },
    {
        name: "CodeSandbox",
        icon: <SiCodesandbox color="#FFFFFF" />
    },
    {
        name: "Topcoder",
        icon: <SiTopcoder color="#29A8E0" />
    },
];


const Page = ({ params }) => {
    const [copied, setCopied] = useState(false);
    
    // React 19 / Next.js async params resolution
    const resolvedParams = use(params);
    const userprofile = resolvedParams?.userprofile;

    const [userData, setUserData] = useState({
        username: "",
        imageurl: "",
        description: "",
        links: []
    });
    const [isDataFetched, setIsDataFetched] = useState(false);

    // Spring Physics 3D Motion
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 200 };
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig);

    const notify = () => toast.success('Copied to Clipboard!', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
        transition: Bounce,
    });

    async function fetchData() {
        try {
            const res = await fetch(`/api/getdata/${userprofile}`);
            const data = await res.json();
            console.log("the user data is: ",data); 
            setUserData(data);
            setIsDataFetched(true);
        } catch (error) {
            console.error("Failed to load user profile", error);
        }
    }

    useEffect(() => {
        if (userprofile) fetchData();
    }, [userprofile]);

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXPos = e.clientX - rect.left;
        const mouseYPos = e.clientY - rect.top;

        mouseX.set(mouseXPos / width - 0.5);
        mouseY.set(mouseYPos / height - 0.5);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    async function handleCopy() {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        notify();
        setTimeout(() => setCopied(false), 2000);
    }

    if (!isDataFetched) return <LoadingScreen />;

    return (

        <div className="relative min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-4 overflow-hidden selection:bg-amber-500/30 selection:text-amber-200">
            
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-600/10 rounded-full blur-[100px] pointer-events-none" />

            {/* 3D Motion Profile Card */}
            <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                className="relative w-full max-w-md bg-slate-900/80 backdrop-blur-xl border border-slate-700/60 p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] group"
            >
                {/* Border Highlight Effect */}
                <div className="absolute inset-0 rounded-3xl border border-amber-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Profile Header */}
                <div className="flex flex-col items-center gap-4 text-center [transform:translateZ(40px)]">
                    <div className="relative group/avatar">
                        <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-amber-700 rounded-full blur-md opacity-75 group-hover/avatar:opacity-100 transition duration-500" />
                        <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-slate-900 bg-slate-800">
                            {userData?.imageurl && (
                                <Image
                                    src={userData.imageurl}
                                    alt={userData?.username || "Profile"}
                                    fill
                                    className="object-cover"
                                />
                            )}
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-center gap-1.5">
                            <h1 className="text-2xl font-bold tracking-tight text-white">
                                @{userData?.username}
                            </h1>
                            <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                        </div>
                        <p className="text-xs uppercase tracking-widest text-amber-400 font-medium mt-1">
                            Digital Creator
                        </p>
                    </div>
                </div>

                {/* Bio Section */}
                <div className="mt-5 text-center [transform:translateZ(30px)]">
                    <p className="text-sm text-slate-300 leading-relaxed font-normal">
                        {userData?.description}
                    </p>
                </div>

                {/* Link Buttons */}
                <div className="mt-6 flex flex-col gap-3 max-h-72 overflow-y-auto [transform:translateZ(20px)] custom-scrollbar p-4">
                    
                    {userData?.links?.map((link, index) => (
                        <LinkButtons key={index} linkText={link?.linkText} linkUrl={link?.linkUrl} logo={(PLATFORMS.find((p)=>p.name===link.linkText)).icon} />
                    ))}
                </div>

            </motion.div>

            {/* Floating Copy Share Widget */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="fixed bottom-6 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:right-8 z-30 w-[calc(100%-2rem)] max-w-sm"
            >
                <div className="p-2.5 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl shadow-xl flex items-center justify-between gap-3">
                    <span className="pl-3 text-xs text-slate-400 truncate font-mono">
                        {typeof window !== 'undefined' ? window.location.href : ''}
                    </span>
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs rounded-xl transition-all active:scale-95 shadow-md shadow-amber-500/20 shrink-0"
                    >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copied' : 'Copy'}
                    </button>
                </div>
            </motion.div>

            <ToastContainer position="top-right" autoClose={3000} theme="dark" transition={Bounce} />
        </div>
    );
};

export default Page;