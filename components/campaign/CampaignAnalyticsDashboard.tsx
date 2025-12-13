import React from "react";
import { CampaignAnalytics } from "../../data/campaignHistory";

interface CampaignAnalyticsDashboardProps {
    data: CampaignAnalytics;
    title: string;
}

export default function CampaignAnalyticsDashboard({ data, title }: CampaignAnalyticsDashboardProps) {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
            <div className="mb-10">
                <h2 className="text-sm font-bold text-slate-900 mb-1">{title}</h2>
                <p className="text-xs text-slate-500">View performance and insights from your past campaigns</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-10">
                {/* Card 1: Email Sent */}
                <div className="bg-white border hover:border-green-500 hover:shadow-md transition-all text-green-600 border-green-500 rounded-lg p-5 relative overflow-hidden h-32 flex flex-col justify-between shadow-sm">
                    <div className="z-10 relative">
                        <h3 className="text-xs font-medium text-slate-500 mb-1">Email Sent</h3>
                        <p className="text-xl font-bold text-black">{data.emailSent.count.toLocaleString()}</p>
                    </div>
                    <div className="z-10 relative">
                        <span className="text-[10px] font-semibold bg-green-50 px-2 py-0.5 rounded text-green-600">{data.emailSent.percentage}</span>
                    </div>
                    {/* Background Icon */}
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="absolute -right-2 -bottom-2 text-slate-200 opacity-60">
                        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
                        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
                        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
                        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
                    </svg>
                </div>

                {/* Card 2: Queued */}
                <div className="bg-white border hover:border-red-400 hover:shadow-md transition-all text-red-500 border-red-400 rounded-lg p-5 relative overflow-hidden h-32 flex flex-col justify-between shadow-sm">
                    <div className="z-10 relative">
                        <h3 className="text-xs font-medium text-slate-500 mb-1">Queued</h3>
                        <p className="text-xl font-bold text-black">{data.queued.count.toLocaleString()}</p>
                    </div>
                    <div className="z-10 relative">
                        <span className="text-[10px] font-semibold text-red-500">{data.queued.status}</span>
                    </div>
                    {/* Background Icon */}
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="absolute -right-2 -bottom-2 text-slate-200 opacity-60">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                </div>

                {/* Card 3: Delivered */}
                <div className="bg-white border hover:border-yellow-400 hover:shadow-md transition-all text-yellow-600 border-yellow-400 rounded-lg p-5 relative overflow-hidden h-32 flex flex-col justify-between shadow-sm">
                    <div className="z-10 relative">
                        <h3 className="text-xs font-medium text-slate-500 mb-1">Delivered</h3>
                        <p className="text-xl font-bold text-black">{data.delivered.count.toLocaleString()}</p>
                    </div>
                    <div className="z-10 relative">
                        <span className="text-[10px] font-semibold text-yellow-600">{data.delivered.rate}</span>
                    </div>
                    {/* Background Icon */}
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="absolute -right-2 -bottom-2 text-slate-200 opacity-60">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                </div>

                {/* Card 4: Bounced */}
                <div className="bg-white border hover:border-orange-400 hover:shadow-md transition-all text-orange-500 border-orange-400 rounded-lg p-5 relative overflow-hidden h-32 flex flex-col justify-between shadow-sm">
                    <div className="z-10 relative">
                        <h3 className="text-xs font-medium text-slate-500 mb-1">Bounced</h3>
                        <p className="text-xl font-bold text-black">{data.bounced.count.toLocaleString()}</p>
                    </div>
                    <div className="z-10 relative">
                        <span className="text-[10px] font-semibold text-orange-500">{data.bounced.rate}</span>
                    </div>
                    {/* Background Icon */}
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="absolute -right-2 -bottom-2 text-slate-200 opacity-60">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="15" y1="9" x2="9" y2="15"></line>
                        <line x1="9" y1="9" x2="15" y2="15"></line>
                    </svg>
                </div>

                {/* Card 5: CTR */}
                <div className="bg-white border hover:border-blue-600 hover:shadow-md transition-all text-blue-600 border-blue-600 rounded-lg p-5 relative overflow-hidden h-32 flex flex-col justify-between shadow-sm">
                    <div className="z-10 relative">
                        <h3 className="text-[10px] font-medium text-slate-500 mb-1">CTR ( Click through rate)</h3>
                        <p className="text-xl font-bold text-black">{data.ctr.count.toLocaleString()}</p>
                    </div>
                    <div className="z-10 relative">
                        <span className="text-[10px] font-semibold text-blue-600">{data.ctr.rate}</span>
                    </div>
                    {/* Background Icon */}
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="absolute -right-2 -bottom-2 text-slate-200 opacity-60">
                        <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"></path>
                        <path d="M13 13l6 6"></path>
                    </svg>
                </div>
            </div>

            {/* Activity Feed Placeholder */}
            <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
                <div className="px-6 py-4 border-b border-slate-100">
                    <h3 className="text-sm font-bold text-slate-800">View Performance</h3>
                </div>
                <div className="p-6 min-h-[400px]">
                    {/* Empty placeholder as per design */}
                </div>
            </div>
        </div>
    );
}
