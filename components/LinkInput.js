"use client"
import { useEffect, useRef, useState } from "react";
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
import "../app/scrollbar.css";


const PLATFORMS = [
    {
        name: "Instagram",
        icon: <FaInstagram color="#E1306C" />,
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


const LinkInput = ({ link, onChange }) => {

    function handleChange(e) {
        setQuery(e.target.value);
        setCurrentIndex(0);
        onChange(link.id, e.target.name, e.target.value)
    }

    const [query, setQuery] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);
    const suggestions = query.trim() ? PLATFORMS.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())) : [];


    const [selectedPlatform, setSelectedPlatform] = useState(null);
    const listRefs = useRef([]);
    const linkUrlRef = useRef();

    useEffect(() => {
        const node = listRefs.current[currentIndex];
        if (node) {
            node.scrollIntoView({ block: 'nearest' })
        }
    }, [currentIndex])


    function handleKeyDown(e) {
        if (suggestions.length == 0) return;
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setCurrentIndex((index) => (index + 1) % suggestions.length);
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            setCurrentIndex((index) => (index - 1 + suggestions.length) % suggestions.length);
        }
        else if (e.key === "Enter") {
            e.preventDefault();
            setQuery("");
            setSelectedPlatform(suggestions[currentIndex]);
            onChange(link.id,e.target.name, suggestions[currentIndex].name)
            linkUrlRef.current.focus();
            
        }

    }


    function handlePointerDown(p){
        setQuery("");
        setSelectedPlatform(p);
        onChange(link.id,"linkText", p.name)
        linkUrlRef.current.focus();
    }

    function handleClosePlatform(){
        setSelectedPlatform(null);
        setQuery("")
    }

    return (
        <div className="link1 sm:grid-cols-2 grid grid-cols-1 sm:flex-row gap-3 w-full">

            {!selectedPlatform && <div className="relative flex-1">
                <input
                    onChange={handleChange}
                    value={query}
                    onKeyDown={handleKeyDown}
                    placeholder="Link Label (e.g. Portfolio)"
                    className="w-full bg-slate-900/80 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 text-sm px-4 h-11 rounded-xl outline-none transition-all duration-200 focus:border-amber-500/80 focus:ring-2 focus:ring-amber-500/20 hover:border-slate-600"
                    name="linkText"
                    type="text"
                />
                {suggestions.length > 0 && <ul className="absolute z-1000 top-[110%] w-full text-white placeholder:text-slate-500 text-sm min-h-11 outline-none transition-all duration-200 flex  flex-col rounded-xl border border-slate-700/80 overflow-hidden bg-slate-900 max-h-40 overflow-y-auto custom-scrollbar" >

                    {suggestions.map((platform, i) => <li key={i}
                        className={`flex items-center w-full flex-1 gap-2 hover:bg-slate-950 cursor-pointer px-4 py-2 ${i === currentIndex && "bg-slate-950"} justify-between group`}
                        ref={(ele) => listRefs.current[i] = ele}
                        onPointerDown={(p)=>{
                            p.preventDefault();
                            handlePointerDown(platform);
                        }}
                    >
                        <div className="flex gap-2 items-center" >
                            <div className="logo">
                                {platform.icon}
                            </div>
                            <div className="name -translate-y-0.5">{platform.name}</div>
                        </div>
                        {<div className={`group-hover:block ${i === currentIndex ? "block" : "hidden"}`}><MdDone /></div>}


                    </li>)}

                </ul>}




            </div>}

            {selectedPlatform && <div className="selected-platform flex h-11 flex-1 border rounded-xl px-4 items-center justify-between bg-slate-950/50 border-slate-700/80 ">
                <div className="info flex items-center gap-2 ">
                    <div className="icon">
                        {selectedPlatform.icon}
                    </div>
                    <div className="name">
                        {selectedPlatform.name}
                    </div>
                </div>
                <div onClick={handleClosePlatform } className="cancel cursor-pointer rounded-full w-6 h-6 flex justify-center items-center hover:bg-slate-800">
                    <IoMdClose />
                </div>
            </div>}

            <div className="relative flex-1">
                <input
                    onChange={handleChange}
                    ref={linkUrlRef}
                    value={link.linkUrl}
                    placeholder="URL (e.g. https://...)"
                    className="w-full bg-slate-900/80 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 text-sm px-4 h-11 rounded-xl outline-none transition-all duration-200 focus:border-amber-500/80 focus:ring-2 focus:ring-amber-500/20 hover:border-slate-600"
                    name="linkUrl"
                    type="text"
                />
            </div>
        </div>
    )
}

export default LinkInput;