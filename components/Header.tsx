"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeaderData } from "../data/headerData";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Fallback icons since we don't have external SVG libraries installed by default
const LogoIcon = () => (
    <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8"
    >
        <path
            d="M4.5 9.5C4.5 9.5 7 13.5 12 13.5C17 13.5 19.5 9.5 19.5 9.5"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M2 12C2 12 6 18 12 18C18 18 22 12 22 12"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const UserIcon = () => (
    <div className="w-10 h-10 rounded-full bg-slate-300 overflow-hidden border-2 border-white/20">
        <svg
            className="w-full h-full text-slate-500"
            fill="currentColor"
            viewBox="0 0 24 24"
        >
            <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
    </div>
);

const UKFlag = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 60 30"
        width="24"
        height="12"
        className="rounded-sm"
    >
        <clipPath id="s">
            <path d="M0,0 v30 h60 v-30 z" />
        </clipPath>
        <clipPath id="t">
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
        </clipPath>
        <g clipPath="url(#s)">
            <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
            <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
            <path
                d="M0,0 L60,30 M60,0 L0,30"
                clipPath="url(#t)"
                stroke="#C8102E"
                strokeWidth="4"
            />
            <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
            <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
        </g>
    </svg>
);

const MenuIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 6H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 12H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 18H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CloseIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 6L6 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);


interface HeaderProps {
    data: HeaderData;
}

const Header: React.FC<HeaderProps> = ({ data }) => {
    const router = useRouter();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleProfileClick = () => {
        const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
        if (isAuthenticated) {
            router.push("/crm/dashboard");
        } else {
            router.push("/auth");
        }
    };

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="w-full h-20 px-4 md:px-8 flex items-center justify-between fixed top-0 left-0 z-50 shadow-md"
                style={{ backgroundColor: "#2C30E8" }}
            >
                {/* Left items: Logo */}
                <Link href="/" className="flex items-center gap-3 cursor-pointer group z-50">
                    <div className="relative">
                        {/* Glow effect for logo */}
                        <div className="absolute inset-0 bg-white/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <LogoIcon />
                    </div>
                    <span className="text-white text-2xl font-bold tracking-tight font-sans group-hover:scale-105 transition-transform duration-300">
                        {data.logo.text}
                    </span>
                </Link>

                {/* Center: Nav links (Desktop) */}
                <nav className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
                    {data.navLinks && data.navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-white/80 hover:text-white font-medium text-sm transition-colors relative group"
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                </nav>

                {/* Right items: Language & Profile & Mobile Toggle */}
                <div className="flex items-center gap-6 z-50">
                    {/* Language Selector (Hidden on small mobile if needed, but keeping for now) */}
                    <div className="hidden sm:flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full cursor-pointer hover:bg-white/20 transition-all border border-white/5 backdrop-blur-sm">
                        <UKFlag />
                        <span className="text-white font-medium text-sm">{data.language.code}</span>
                        <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="text-white/70"
                        >
                            <path
                                d="M6 9L12 15L18 9"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>

                    {/* User Profile */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleProfileClick}
                        className="cursor-pointer relative hidden sm:block"
                    >
                        <div className="absolute inset-0 bg-blue-400 blur-md rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300" />

                        {/* Use image if valid, otherwise fallback */}
                        {data.user.avatarUrl && !data.user.avatarUrl.includes("placeholder") ? (
                            <img src={data.user.avatarUrl} alt={data.user.alt} className="w-10 h-10 rounded-full border-2 border-white/20 object-cover relative z-10" />
                        ) : (
                            <div className="relative z-10">
                                <UserIcon />
                            </div>
                        )}
                    </motion.div>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-white p-2"
                    >
                        {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 bg-[#2C30E8] z-40 pt-24 px-6 md:hidden flex flex-col gap-8"
                    >
                        <nav className="flex flex-col gap-6 text-center">
                            {data.navLinks && data.navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-white text-2xl font-semibold hover:text-white/80 transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="flex flex-col items-center gap-6 mt-8 border-t border-white/10 pt-8">
                            {/* Mobile User Profile Section */}
                            <div
                                onClick={() => {
                                    handleProfileClick();
                                    setIsMobileMenuOpen(false);
                                }}
                                className="flex items-center gap-3 cursor-pointer p-4 bg-white/10 rounded-xl w-full justify-center"
                            >
                                <UserIcon />
                                <span className="text-white font-medium">My Profile</span>
                            </div>

                            {/* Mobile Language */}
                            <div className="flex items-center gap-2 text-white">
                                <UKFlag />
                                <span>{data.language.code}</span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Header;
