"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { sidebarData, SidebarLink } from "../data/sidebarData";
import { getCurrentUser } from "../data/users";

// Icons mapping
const Icons: Record<string, React.FC<{ className?: string }>> = {
    dashboard: ({ className }) => (
        <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
    ),
    crm: ({ className }) => (
        <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
    ),
    invoice: ({ className }) => (
        <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
    ),
    accounting: ({ className }) => (
        <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
    ),
    inventory: ({ className }) => (
        <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="21 8 21 21 3 21 3 8"></polyline><rect x="1" y="3" width="22" height="5"></rect><line x1="10" y1="12" x2="14" y2="12"></line></svg>
    ),
    campaign: ({ className }) => (
        <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
    ),
    campaign_builder: ({ className }) => (
        <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 1 3 3v7h6l-8 8-8-8h6V5a3 3 0 0 1 3-3z"></path></svg>
    ),
    cloud: ({ className }) => (
        <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>
    ),
    analytics: ({ className }) => (
        <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
    ),
    dot: ({ className }) => (
        <svg className={className} width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8"></circle></svg>
    ),
    menu: ({ className }) => (
        <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
    ),
    chevronDown: ({ className }) => (
        <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    ),
};

const SidebarItem = ({ item, isCollapsed, pathname }: { item: SidebarLink; isCollapsed: boolean; pathname: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    const Icon = Icons[item.icon] || Icons.dot;
    const isActive = pathname === item.href || (item.subItems && item.subItems.some((sub) => pathname === sub.href));

    return (
        <div className="mb-1">
            <Link
                href={item.subItems ? "#" : item.href}
                onClick={(e) => {
                    if (item.subItems) {
                        e.preventDefault();
                        setIsOpen(!isOpen);
                    }
                }}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors cursor-pointer group
          ${isActive ? "text-blue-600 bg-blue-50" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}
        `}
            >
                <span className="flex-shrink-0">
                    <Icon className={isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"} />
                </span>

                {!isCollapsed && (
                    <div className="flex-1 flex items-center justify-between overflow-hidden whitespace-nowrap">
                        <span className="font-normal text-sm">{item.label}</span>
                        {item.subItems && (
                            <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
                                <Icons.chevronDown className="text-slate-400" />
                            </motion.span>
                        )}
                    </div>
                )}
            </Link>

            <AnimatePresence>
                {item.subItems && isOpen && !isCollapsed && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-10 pr-2 space-y-1 pt-1"
                    >
                        {item.subItems.map((sub, idx) => (
                            <Link
                                key={idx}
                                href={sub.href}
                                className={`block py-2 px-3 text-sm rounded-md transition-colors 
                  ${pathname === sub.href ? "text-blue-600 bg-blue-50/50" : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"}
                `}
                            >
                                {sub.label}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [userName, setUserName] = useState("User");
    const pathname = usePathname();

    useEffect(() => {
        const currentUser = getCurrentUser();
        if (currentUser) {
            // Extract first name for "Hello X"
            setUserName(currentUser.name.split(" ")[0]);
        } else {
            // Fallback for demo if no auth set
            setUserName("Amanda");
        }
    }, []);

    return (
        <motion.aside
            animate={{ width: isCollapsed ? 80 : 260 }}
            transition={{ ease: "easeInOut", duration: 0.3 }}
            className="h-screen bg-white border-r border-slate-200 sticky top-0 left-0 z-40 flex flex-col shadow-[2px_0_20px_rgba(0,0,0,0.02)]"
        >
            {/* Header / User Profile */}
            <div className="p-5 flex items-center justify-between border-b border-slate-100">
                <div className={`flex items-center gap-3 overflow-hidden ${isCollapsed ? "justify-center w-full" : ""}`}>
                    <div className="w-9 h-9 rounded-full bg-slate-200 shrink-0 overflow-hidden relative">
                        <img src="/avatar.jpg" alt="User" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
                    </div>
                    {!isCollapsed && (
                        <div className="flex flex-col">
                            <span className="text-sm font-semibold text-slate-800 truncate">Hello {userName}</span>
                            <span className="text-xs text-slate-400">Getting Started</span>
                        </div>
                    )}
                </div>
                {!isCollapsed && (
                    <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-1 hover:bg-slate-100 rounded-md text-slate-500">
                        <Icons.menu />
                    </button>
                )}
            </div>

            {/* Collapse Toggle (Mobile/Tablet Friendly if needed, but handled above for desktop) */}
            {isCollapsed && (
                <div className="flex justify-center py-2 border-b border-slate-100 cursor-pointer" onClick={() => setIsCollapsed(false)}>
                    <Icons.menu className="text-slate-400 mx-auto" />
                </div>
            )}


            {/* Links */}
            <div className="flex-1 overflow-y-auto py-6 px-3 custom-scrollbar">
                {/* Main Links */}
                <div className="mb-6">
                    {sidebarData.mainLinks.map((link) => (
                        <SidebarItem key={link.label} item={link} isCollapsed={isCollapsed} pathname={pathname} />
                    ))}
                </div>

                {/* Divider */}
                <div className="h-px bg-slate-100 my-4 mx-2"></div>

                {/* Secondary Links */}
                <div>
                    {sidebarData.secondaryLinks.map((link) => (
                        <SidebarItem key={link.label} item={link} isCollapsed={isCollapsed} pathname={pathname} />
                    ))}
                </div>
            </div>
        </motion.aside>
    );
}
