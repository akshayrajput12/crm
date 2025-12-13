"use client";

import React, { useEffect, useState } from "react";
import { getActiveCampaigns, ActiveCampaignItem } from "../../../../data/activeCampaigns";
import CampaignAnalyticsDashboard from "../../../../components/campaign/CampaignAnalyticsDashboard";
import Link from "next/link";

export default function ActiveCampaignPage() {
    const [activeCampaigns, setActiveCampaigns] = useState<ActiveCampaignItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCampaign, setSelectedCampaign] = useState<ActiveCampaignItem | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const data = await getActiveCampaigns();
                setActiveCampaigns(data);
            } catch (error) {
                console.error("Failed to fetch active campaigns", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const [stoppingCampaign, setStoppingCampaign] = useState<ActiveCampaignItem | null>(null);

    // Helper to stop campaign (Mock function)
    const handleStopCampaign = (campaign: ActiveCampaignItem) => {
        setStoppingCampaign(campaign);
    };

    const confirmStop = () => {
        if (stoppingCampaign) {
            setActiveCampaigns(prev => prev.filter(c => c.id !== stoppingCampaign.id));
            setStoppingCampaign(null);
        }
    };

    const cancelStop = () => {
        setStoppingCampaign(null);
    };

    // 1. Stop Confirmation View
    if (stoppingCampaign) {
        return (
            <div className="p-6 md:p-8 w-full max-w-[1600px] mx-auto min-h-screen bg-white font-sans text-slate-800 animate-in fade-in zoom-in-95 duration-300">
                {/* Header matching the specific campaign context from screenshot */}
                <div className="mb-12 border-b border-slate-100 pb-6">
                    <h1 className="text-xl font-bold text-slate-900 mb-1">{stoppingCampaign.name}</h1>
                    <p className="text-xs text-slate-500">View performance and insights from Active Campaign</p>
                </div>

                <div className="flex flex-col items-center justify-center h-[500px]">
                    <div className="w-full max-w-2xl border border-slate-300 rounded-lg p-16 flex flex-col items-center justify-center shadow-sm bg-white gap-10">
                        <h2 className="text-xl font-bold text-slate-900 text-center">Are you Sure you want to STOP Campaign?</h2>

                        <div className="flex items-center gap-6 w-full justify-center">
                            <button
                                onClick={cancelStop}
                                className="px-8 py-3 rounded-md border border-slate-300 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors w-32"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmStop}
                                className="px-8 py-3 rounded-md bg-rose-600 text-white font-semibold text-sm hover:bg-rose-700 transition-colors shadow-sm w-32"
                            >
                                Yes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // 2. Detail View State
    if (selectedCampaign) {
        return (
            <div className="p-6 md:p-8 w-full max-w-[1600px] mx-auto min-h-screen bg-white font-sans text-slate-800 animate-in fade-in slide-in-from-right-4 duration-500">
                {/* Back Button */}
                <button
                    onClick={() => setSelectedCampaign(null)}
                    className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium mb-6 transition-colors"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Back to Active Campaigns
                </button>

                <CampaignAnalyticsDashboard
                    data={selectedCampaign.analytics}
                    title={selectedCampaign.name}
                />
            </div>
        );
    }

    return (
        <div className="p-6 md:p-8 w-full max-w-[1600px] mx-auto min-h-screen bg-white font-sans text-slate-800">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 mb-1">Campaign Builder</h1>
                <p className="text-xs text-slate-500">Start your campaign with precision targeting and smart segmentation.</p>
            </div>

            {/* Navigation Tabs */}
            <div className="flex bg-slate-100 p-1 rounded-lg w-fit mb-12">
                <Link href="/crm/campaign/new-campaign" className="px-6 py-2 rounded-md text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                    Build a new Campaign
                </Link>
                <Link href="/crm/campaign/history" className="px-6 py-2 rounded-md text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    Campaign History
                </Link>
                <button className="px-6 py-2 rounded-md text-xs font-semibold bg-white shadow-sm text-slate-800 flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    Active Campaign
                </button>
            </div>

            {loading ? (
                // Loading State
                <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            ) : activeCampaigns.length === 0 ? (
                // 3. Empty State
                <div className="flex flex-col items-center justify-center min-h-[400px] text-center animate-in fade-in duration-700">
                    <p className="text-sm font-medium text-slate-900">No Active Campaigns !!</p>
                </div>
            ) : (
                // 4. List View
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {activeCampaigns.map((campaign) => (
                        <div
                            key={campaign.id}
                            className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-center justify-between gap-4 relative"
                        >
                            <div className="flex-1 w-full relative">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-sm font-bold text-slate-800">{campaign.name}</h3>
                                    {/* Simple Ongoing Badge */}
                                    <span className="md:absolute md:right-0 md:top-0 bg-green-100 text-green-700 text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                                        Ongoing
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 text-xs text-slate-500 mt-2">
                                    <span className="font-medium text-slate-400">Start Date:</span>
                                    <span className="text-slate-600">{campaign.startDate}</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0 justify-end">
                                <button
                                    onClick={() => handleStopCampaign(campaign)}
                                    className="bg-rose-600 hover:bg-rose-700 text-white rounded-md px-5 py-2.5 text-xs font-semibold transition-colors shadow-sm min-w-[120px]"
                                >
                                    STOP Campaign
                                </button>
                                <button
                                    onClick={() => setSelectedCampaign(campaign)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-md px-5 py-2.5 text-xs font-semibold transition-colors shadow-sm min-w-[120px]"
                                >
                                    View Analytics
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
