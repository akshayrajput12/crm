"use client";

import React from "react";
import { motion } from "framer-motion";
import { HeroData } from "../data/heroData";
import Link from "next/link";

interface HeroProps {
    data: HeroData;
}

const Hero: React.FC<HeroProps> = ({ data }) => {
    return (
        <section className="w-full flex flex-col items-center justify-center pt-48 pb-12 px-4 md:px-8 text-center bg-white min-h-[50vh]">
            <div className="max-w-5xl mx-auto space-y-10">
                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-4xl md:text-5xl font-semibold text-slate-900 leading-tight tracking-tight"
                >
                    {data.headline.line1} <br className="hidden md:block" />
                    {data.headline.line2}{" "}
                    <span className="text-slate-900">{data.headline.highlight}</span>
                </motion.h1>

                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-2"
                >
                    {/* Primary Button (Explore) */}
                    <Link href={data.buttons.primary.href} className="w-full sm:w-auto">
                        <button
                            className="w-full sm:w-40 px-6 py-3 rounded-lg text-white font-medium text-sm transition-all hover:opacity-90 active:scale-95 shadow-md shadow-blue-500/20"
                            style={{ background: "linear-gradient(90deg, #4346F1 0%, #2C30E8 100%)" }}
                        >
                            {data.buttons.primary.text}
                        </button>
                    </Link>

                    {/* Secondary Button (Request a Demo) */}
                    <Link href={data.buttons.secondary.href} className="w-full sm:w-auto">
                        <button className="w-full sm:w-40 px-6 py-3 rounded-lg bg-white text-slate-700 font-medium text-sm border border-slate-200 hover:bg-slate-50 transition-all active:scale-95">
                            {data.buttons.secondary.text}
                        </button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
