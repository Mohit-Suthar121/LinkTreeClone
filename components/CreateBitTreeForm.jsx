"use client";
import React from 'react'
import Navbar from "@/components/Navbar";
import LinkInput from "@/components/LinkInput";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import Image from "next/image";
import LoadingScreen from "@/components/LoadingScreen";

const CreateBitTreeForm = () => {

    const [uploadingImage, setUploadingImage] = useState(false);
    const [userImageUrl, setUserImageUrl] = useState(null);
    const [imageError, setImageError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [userLinks, setUserLinks] = useState([]);
    const [nameError, setNameError] = useState(false);

    const router = useRouter();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();

    const username = watch("username");

    useEffect(() => {
        setNameError(false);
    }, [username]);

    async function handleImageUpload(e) {
        const file = e.target.files[0];
        if (!file) return;

        setUploadingImage(true);
        setImageError(false);

        const formData = new FormData();
        formData.append("file", file);

        try {

            const response = await fetch(
                "/api/upload",
                {
                    method:"POST",
                    body:formData
                }
            )

            const data = await response.json();
            if (data.url) {
                setUserImageUrl(data.url);
            }

        } catch (error) {
            console.error("Image upload failed:", error);
        } finally {
            setUploadingImage(false);
        }
    }





    function handleNewLink() {
        const newLink = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            linkText: "",
            linkUrl: "",
        };
        setUserLinks((prev) => [...prev, newLink]);
    }
    

    function updateLink(userid, name, value) {
        setUserLinks((prev) =>
            prev.map((item) =>
                item.id === userid ? { ...item, [name]: value } : item
            )
        );
        
    }
    useEffect(()=>{
        console.log(userLinks)
    },[userLinks])

    async function handleSave(data) {
        setIsLoading(true);

        if (!userImageUrl) {
            setImageError(true);
            setIsLoading(false);
            return;
        }

        const mergedData = { ...data, links: userLinks, imageurl: userImageUrl };

        try {
            const res = await fetch("/api/savedata", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(mergedData),
            });

            if (res.status === 409) {
                setNameError(true);
                window.scrollTo({ top: 0, behavior: "smooth" });
                setIsLoading(false);
                return;
            }

            if (!res.ok) {
                setIsLoading(false);
                return;
            }

            setIsLoading(false);
            router.push(`/${data.username}`);
        } catch (error) {
            console.error("Error saving data:", error);
            setIsLoading(false);
        }
    }

    if (isLoading && !nameError) return <LoadingScreen />;

    return (


        <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center">
            <Navbar />

            <main className="w-full max-w-2xl px-4 py-12 md:py-16 flex justify-center">
                <div className="w-full bg-slate-800/80 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-slate-700/60 shadow-2xl">

                    {/* Header */}
                    <header className="mb-8 space-y-2 text-center md:text-left">
                        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
                            Create your <span className="text-amber-400">BitTree</span>
                        </h1>
                        <p className="text-slate-400 font-medium text-sm md:text-base">
                            Set up your personal ecosystem in three quick steps.
                        </p>
                    </header>

                    <form onSubmit={handleSubmit(handleSave)} className="flex flex-col gap-8" autoComplete="off">

                        {/* Step 1: Claim Handle */}
                        <div className="flex flex-col gap-3">
                            <label className="text-base md:text-lg font-bold flex items-center gap-3 text-slate-200">
                                <span className="flex items-center justify-center w-7 h-7 bg-amber-400 text-slate-950 font-black rounded-full text-sm">
                                    1
                                </span>
                                Claim your Handle
                            </label>

                            <div className="relative flex items-center">
                                <span className="absolute left-4 text-slate-400 font-semibold text-sm select-none pointer-events-none">
                                    bittree.com/
                                </span>
                                <input
                                    {...register("username", { required: true })}
                                    placeholder="username"
                                    className="w-full bg-slate-900 border-2 border-slate-700/80 p-4 pl-32 h-14 rounded-2xl text-white placeholder-slate-500 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all outline-none font-medium"
                                    type="text"
                                />
                            </div>

                            {nameError && (
                                <p className="text-sm font-semibold text-rose-400 ml-1">
                                    * Username is already taken!
                                </p>
                            )}
                            {errors.username && (
                                <p className="text-sm font-semibold text-rose-400 ml-1">
                                    * Username is required!
                                </p>
                            )}
                        </div>

                        {/* Step 2: Add Links */}
                        <div className="flex flex-col gap-3">
                            <label className="text-base md:text-lg font-bold flex items-center gap-3 text-slate-200">
                                <span className="flex items-center justify-center w-7 h-7 bg-amber-400 text-slate-950 font-black rounded-full text-sm">
                                    2
                                </span>
                                Add Links
                            </label>

                            <div className="flex flex-col gap-3 max-h-80 bg-slate-900/60 border-2 border-slate-700/60 p-4 rounded-2xl scrollbar-thin scrollbar-thumb-slate-700">
                                {userLinks.map((link, index) => (
                                    <div key={link.id} className="transition-all duration-200 flex items-center gap-3">
                                        <span className="shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-slate-800 border border-slate-700 text-amber-400 font-bold text-xs">
                                            #{index + 1}
                                        </span>
                                        <div className="grow">
                                            <LinkInput onChange={updateLink} link={link} />
                                        </div>
                                    </div>
                                ))}

                                {userLinks.length === 0 && (
                                    <p className="text-slate-500 text-sm text-center py-6 italic font-medium">
                                        No links added yet. Click below to add your first link!
                                    </p>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={handleNewLink}
                                className="w-full md:w-fit px-5 py-3 rounded-xl border-2 border-dashed border-slate-700 hover:border-amber-400 hover:bg-slate-800 font-bold text-amber-400 hover:text-amber-300 transition-all text-sm flex items-center justify-center gap-2"
                            >
                                + Add New Link
                            </button>
                        </div>

                        {/* Step 3: Profile Details */}
                        <div className="flex flex-col gap-3">
                            <label className="text-base md:text-lg font-bold flex items-center gap-3 text-slate-200">
                                <span className="flex items-center justify-center w-7 h-7 bg-amber-400 text-slate-950 font-black rounded-full text-sm">
                                    3
                                </span>
                                Profile Details
                            </label>

                            <div className="flex flex-col gap-4">
                                <input
                                    className="hidden"
                                    type="file"
                                    id="fileUpload"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                />

                                <label
                                    htmlFor="fileUpload"
                                    className="group w-full border-2 border-dashed border-slate-700 hover:border-amber-400 bg-slate-900/60 hover:bg-slate-900 p-3 rounded-2xl cursor-pointer flex items-center justify-between transition-all"
                                >
                                    <div className="flex items-center gap-3">
                                        {userImageUrl ? (
                                            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400">
                                                <Image
                                                    alt="Profile Preview"
                                                    src={userImageUrl}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        ) : (
                                            <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 font-bold text-xs">
                                                IMG
                                            </div>
                                        )}

                                        <span className="text-slate-300 text-sm font-medium">
                                            {uploadingImage
                                                ? "Uploading image..."
                                                : userImageUrl
                                                    ? "Image uploaded successfully!"
                                                    : "Upload Profile Picture"}
                                        </span>
                                    </div>

                                    <span className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition-all">
                                        {uploadingImage ? "Uploading..." : "Browse"}
                                    </span>
                                </label>

                                {imageError && (
                                    <p className="text-sm font-semibold text-rose-400 ml-1">
                                        * Profile image is required!
                                    </p>
                                )}

                                <div>
                                    <input
                                        {...register("description", { required: true })}
                                        className="w-full bg-slate-900 border-2 border-slate-700/80 p-4 h-14 rounded-2xl text-white placeholder-slate-500 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all outline-none font-medium"
                                        placeholder="Short bio or description"
                                        type="text"
                                    />
                                    {errors.description && (
                                        <p className="text-sm font-semibold text-rose-400 ml-1 mt-1">
                                            * Bio is required!
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Submit Action */}
                        <button
                            type="submit"
                            className="mt-2 w-full py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-[0.99] font-black text-lg text-slate-950 shadow-lg shadow-amber-400/10 transition-all uppercase tracking-wider"
                        >
                            Create Your BitTree
                        </button>

                    </form>
                </div>
            </main>
        </div>

    );
}

export default CreateBitTreeForm;