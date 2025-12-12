"use client";

import React from "react";
import { FeaturesData } from "../data/featuresData";
import Link from "next/link";
import { motion } from "framer-motion";

interface FeaturesSectionProps {
    data: FeaturesData;
}

const Icons = {
    data: () => (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#4346F1]">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 12H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 8V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    rocket: () => (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#4346F1]">
            <path d="M4.5 16.5C5.0 16.5 6.5 15.0 8.0 15.0C9.5 15.0 11.0 16.5 12.0 17.0C13.0 17.5 13.5 18.0 14.5 18.0C15.5 18.0 16.5 17.5 17.5 17.0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14.5 10.5C14.5 10.5 16.5 12.0 17.0 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20.5 5.5L14.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18.5 3.5C18.5 3.5 21.0 5.0 20.5 8.0C20.0 11.0 15.5 15.5 15.5 15.5C15.5 15.5 14.0 14.0 11.5 14.0C9.0 14.0 5.5 16.5 3.5 18.5C3.5 18.5 4.0 12.0 7.5 8.5C11.0 5.0 16.0 3.5 18.5 3.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    cloud: () => (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#4346F1]">
            <path d="M18.0 10.0H18.5C20.433 10.0 22.0 11.567 22.0 13.5C22.0 15.433 20.433 17.0 18.5 17.0H7.5C4.46243 17.0 2.0 14.5376 2.0 11.5C2.0 8.46243 4.46243 6.0 7.5 6.0C7.75 6.0 8.0 6.0 8.25 6.05C9.0 3.8 11.1 2.2 13.5 2.2C16.8137 2.2 19.5 4.88629 19.5 8.2C19.5 8.9 19.35 9.55 19.1 10.15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    layers: () => (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#4346F1]">
            <path d="M2.0 17.0L12.0 22.0L22.0 17.0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2.0 12.0L12.0 17.0L22.0 12.0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12.0 2.0L2.0 7.0L12.0 12.0L22.0 7.0L12.0 2.0Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    chart: () => (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#4346F1]">
            <path d="M18.0 20.0V10.0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12.0 20.0V4.0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6.0 20.0V14.0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    shield: () => (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#4346F1]">
            <path d="M12.0 22.0C12.0 22.0 20.0 18.0 20.0 12.0V5.0L12.0 2.0L4.0 5.0V12.0C4.0 18.0 12.0 22.0 12.0 22.0Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
};

const FeaturesSection: React.FC<FeaturesSectionProps> = ({ data }) => {
    return (
        <section className="w-full py-20 px-4 md:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">{data.title}</h2>
                    <p className="text-slate-500 text-lg leading-relaxed">
                        {data.subtitle}
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {data.items.map((item, index) => {
                        // Basic icon mapping (fallback to first if mismatch involved, but strongly typed)
                        const IconComponent = Icons[item.icon] || Icons.data;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="flex flex-col items-start text-left p-6 hover:bg-slate-50 rounded-xl transition-colors"
                            >
                                <div className="mb-6">
                                    <IconComponent />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                                <p className="text-slate-500 mb-4 leading-relaxed text-sm">
                                    {item.description}
                                </p>
                                <Link
                                    href={item.linkHref}
                                    className="text-[#4346F1] font-medium text-sm hover:underline"
                                >
                                    {item.linkText}
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
