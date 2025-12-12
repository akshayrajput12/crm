"use client";

import React, { useEffect, useState } from "react";
import { getDashboardData, DashboardData } from "../../../data/dashboardData";
import { getCurrentUser } from "../../../data/users";

export default function DashboardPage() {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate user authentication connection
        const currentUser = getCurrentUser();
        // Defaulting to u_1 if not found for demo purposes, 
        // in real app we'd redirect to login or show empty state
        const userId = currentUser ? currentUser.id : "u_1";

        const fetchData = async () => {
            const dashboardData = await getDashboardData(userId);
            setData(dashboardData);
            setLoading(false);
        };

        fetchData();
    }, []);

    if (loading || !data) {
        return <div className="p-8 w-full h-[50vh] flex items-center justify-center text-slate-400">Loading Dashboard...</div>;
    }

    const { stats, leads, campaigns, aws, dlq } = data;

    return (
        <div className="p-8 w-full max-w-[1600px] mx-auto space-y-8">
            {/* Page Header */}
            <h1 className="text-2xl font-semibold text-slate-800 tracking-tight">Dashboard</h1>

            {/* Top Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300">
                        <h3 className="text-slate-500 font-normal mb-3 text-sm">{stat.label}</h3>
                        <p className="text-4xl font-semibold text-slate-800 mb-5 tracking-tight">{stat.value}</p>
                        <div className="flex items-center justify-between">
                            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium
                        ${stat.isPositive ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}
                    `}>
                                <span>{stat.change}</span>
                                <span className="font-normal opacity-80">{stat.changeLabel} {stat.isPositive ? '↑' : '↓'}</span>
                            </div>
                            <button className="text-xs font-normal text-slate-500 hover:text-blue-600 transition-colors flex items-center gap-1 group">
                                See Details <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Middle Row: Data Leads & Campaign Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Data Leads Center */}
                <div className="bg-white p-7 rounded-2xl border border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                    <h3 className="text-lg font-semibold text-slate-800 mb-1">Data Leads Center</h3>
                    <p className="text-slate-400 text-xs mb-8 font-normal">Quick Overview of Sales leads Perfomance</p>

                    <div className="flex items-start justify-between mb-8 px-2">
                        <div>
                            <p className="text-3xl font-semibold text-slate-800 mb-1">{leads.totalLeads}</p>
                            <p className="text-slate-400 text-xs font-normal uppercase tracking-wide">Total leads</p>
                        </div>
                        <div className="text-right">
                            <p className="text-3xl font-semibold text-slate-800 mb-1">{leads.leadsQualified}</p>
                            <p className="text-slate-400 text-xs font-normal uppercase tracking-wide">Leads Qualified</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 mb-8 px-2">
                        <div>
                            <p className="text-2xl font-semibold text-slate-800 mb-1">{leads.newLeads}</p>
                            <p className="text-slate-400 text-xs font-normal">New Leads</p>
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between text-xs font-medium mb-2">
                                <span className="text-blue-600 font-normal">Conversion Rate</span>
                                <span className="text-slate-600 font-normal">{leads.conversionRate}</span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-blue-600 rounded-full"
                                    style={{ width: `${leads.conversionPercent}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-700 active:scale-[0.98] transition-all shadow-blue-500/20 shadow-lg flex items-center justify-center gap-2 group">
                        See Details <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                    </button>
                </div>

                {/* Campaign Performance */}
                <div className="bg-white p-7 rounded-2xl border border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                    <h3 className="text-lg font-semibold text-slate-800 mb-1">Campaign Perfomance</h3>
                    <p className="text-slate-400 text-xs mb-8 font-normal">Quick Overview of Campaigns & Email Impact</p>

                    <div className="flex items-start justify-between mb-8 px-2">
                        <div>
                            <p className="text-3xl font-semibold text-slate-800 mb-1">{campaigns.emailSent}</p>
                            <p className="text-slate-400 text-xs font-normal uppercase tracking-wide">Email Sent</p>
                        </div>
                        <div className="text-right">
                            <p className="text-3xl font-semibold text-slate-800 mb-1">{campaigns.bounceRate}</p>
                            <p className="text-slate-400 text-xs font-normal uppercase tracking-wide">Bounce Rate</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-8 mb-8 px-2">
                        <div>
                            <p className="text-2xl font-semibold text-slate-800 mb-1">{campaigns.ctr}</p>
                            <p className="text-slate-400 text-xs font-normal">(CTR) Click Through Rate</p>
                        </div>

                        {/* Mini Chart Visualization */}
                        <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <div className="relative w-12 h-12">
                                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                    {/* Background Circle */}
                                    <path className="text-slate-200" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                                    {/* Red Segment (Bounce) */}
                                    <path className="text-rose-500" strokeDasharray="10, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                                    {/* Green Segment (Sent) - Offset by previous */}
                                    <path className="text-emerald-500" strokeDasharray="45, 100" strokeDashoffset="-10" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                                    {/* Orange Segment (CTR) */}
                                    <path className="text-orange-400" strokeDasharray="30, 100" strokeDashoffset="-55" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                                </svg>
                            </div>
                            <div className="text-[10px] text-slate-600 space-y-1.5 font-normal">
                                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-500"></span>Bounce: {campaigns.chartData.bounce}%</div>
                                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-orange-400"></span>CTR: {campaigns.chartData.ctr}%</div>
                                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span>Sent: {campaigns.chartData.sent}%</div>
                            </div>
                        </div>
                    </div>

                    <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-700 active:scale-[0.98] transition-all shadow-blue-500/20 shadow-lg flex items-center justify-center gap-2 group">
                        See Details <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                    </button>
                </div>
            </div>

            {/* Bottom Row: AWS & Dead Letter Queue */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* AWS Services Performance */}
                <div className="lg:col-span-2">
                    <h3 className="text-xl font-semibold text-slate-800 mb-6 tracking-tight">AWS services Perfomance</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {aws.map((service, idx) => (
                            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                                <div className="flex justify-between items-start mb-5">
                                    <div>
                                        <h4 className="font-semibold text-slate-800 flex items-center gap-2">
                                            {service.name}
                                            <span className="text-slate-400 text-sm font-normal">
                                                {service.icon === 'bell' && '🔔'}
                                                {service.icon === 'mail' && '✉️'}
                                                {service.icon === 'inbox' && '📥'}
                                            </span>
                                        </h4>
                                        <p className="text-[10px] text-slate-400 font-normal mt-0.5">{service.fullName}</p>
                                    </div>
                                    <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider">{service.status}</span>
                                </div>

                                <div className="grid grid-cols-3 gap-2 text-xs mb-8 relative z-10">
                                    {service.metrics.map((metric, mIdx) => (
                                        <div key={mIdx}>
                                            <p className="font-semibold text-slate-900 text-sm mb-0.5">{metric.value}</p>
                                            <p className="text-[10px] text-slate-400 leading-tight font-normal" dangerouslySetInnerHTML={{ __html: metric.label.replace(' ', '<br/>') }}></p>
                                        </div>
                                    ))}
                                </div>

                                {/* Decorative Graph Gradient */}
                                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-emerald-50 to-transparent opacity-60">
                                    <svg viewBox="0 0 100 40" className="w-full h-full fill-emerald-100/50" preserveAspectRatio="none">
                                        {idx === 0 && <path d="M0,40 L0,30 C20,30 40,10 60,20 C80,30 100,5 100,5 L100,40 Z" />}
                                        {idx === 1 && <path d="M0,40 L0,35 C30,35 50,15 70,25 C90,35 100,10 100,10 L100,40 Z" />}
                                        {idx === 2 && <path d="M0,40 L0,32 C25,32 50,20 75,28 C85,32 100,15 100,15 L100,40 Z" />}
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Dead Letter Queue (DLQ) */}
                <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-1">Dead Letter Queue (DLQ)</h3>

                        <div className="mt-6 mb-4">
                            <p className="text-[10px] uppercase font-semibold text-slate-400 mb-1 tracking-wider">Current DLQ Depth</p>
                            <div className="flex justify-between items-end">
                                <p className="text-3xl font-normal text-slate-900">{dlq.depth}</p>
                                <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2.5 py-1 rounded-full font-semibold uppercase">{dlq.status}</span>
                            </div>
                        </div>

                        {/* Graph Area */}
                        <div className="h-32 w-full relative border-l border-b border-slate-100 mb-2">
                            <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
                                {/* Thresholds */}
                                <line x1="0" y1="10" x2="100" y2="10" stroke="#fca5a5" strokeWidth="0.5" strokeDasharray="3,3" />
                                <text x="0" y="8" fontSize="3" fill="#fca5a5" fontWeight="semibold">CRITICAL</text>

                                <line x1="0" y1="25" x2="100" y2="25" stroke="#fdba74" strokeWidth="0.5" strokeDasharray="3,3" />
                                <text x="0" y="23" fontSize="3" fill="#fdba74" fontWeight="semibold">WARNING</text>

                                {/* Chart Line */}
                                <path
                                    d="M0,45 C10,15 20,40 30,30 C40,20 50,45 60,35 C70,25 80,10 90,20 C95,25 100,30 100,30"
                                    fill="none"
                                    stroke="#ef4444"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M0,45 C10,15 20,40 30,30 C40,20 50,45 60,35 C70,25 80,10 90,20 C95,25 100,30 100,30 V50 H0 Z"
                                    fill="url(#gradientRed)"
                                    opacity="0.15"
                                />
                                <defs>
                                    <linearGradient id="gradientRed" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#ef4444" />
                                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <circle cx="90" cy="20" r="2" fill="white" stroke="#3b82f6" strokeWidth="1.5" />
                                <circle cx="98" cy="30" r="2" fill="#3b82f6" />
                            </svg>
                        </div>
                        <div className="flex justify-between text-[8px] uppercase font-semibold text-slate-400 mt-2">
                            <span>09:00</span>
                            <span>11:00</span>
                            <span>13:00</span>
                            <span>15:00</span>
                            <span>17:00</span>
                        </div>

                        <div className="mt-8 flex justify-between items-center px-2">
                            <div>
                                <p className="text-2xl font-semibold text-slate-900">{dlq.messagesSent}</p>
                                <p className="text-[10px] uppercase font-semibold text-slate-400">Messages Sent to DLQ</p>
                            </div>
                            <div className="text-right">
                                <p className="text-2xl font-semibold text-slate-900">{dlq.errorRate}</p>
                                <p className="text-[10px] uppercase font-semibold text-slate-400">Error Rate</p>
                            </div>
                        </div>

                        <div className="mt-6">
                            <p className="text-xs font-semibold text-slate-800 mb-3">Recent Alerts</p>
                            <div className="bg-slate-50 p-3 rounded-xl flex justify-between items-center text-xs border border-slate-100">
                                <span className="text-slate-600 truncate mr-2 font-medium">{dlq.alert}</span>
                                <span className="text-blue-600 cursor-pointer hover:underline font-bold text-[10px] uppercase">Details</span>
                            </div>
                        </div>
                    </div>

                    <button className="w-full mt-6 py-3 bg-blue-600 text-white rounded-xl font-medium text-sm hover:bg-blue-700 active:scale-[0.98] transition-all shadow-blue-500/20 shadow-lg flex items-center justify-center gap-2 group">
                        See Details <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
