import React from "react";
import { CampaignData } from "../../app/crm/campaign/new-campaign/page";

interface PreviewAndSendStepProps {
    onBack: () => void;
    onLaunch: () => void;
    campaignData: CampaignData;
    onEditCampaign: () => void;
    onEditSchedule: () => void;
    onEditCreator: () => void;
}

export default function PreviewAndSendStep({
    onBack,
    onLaunch,
    campaignData,
    onEditCampaign,
    onEditSchedule,
    onEditCreator
}: PreviewAndSendStepProps) {

    // Helper to format audience count
    const getAudienceDisplay = () => {
        if (campaignData.audienceCount > 0) {
            return `${campaignData.audienceCount.toLocaleString()} Total Leads selected`;
        }
        return "No leads selected";
    };

    // Helper to format schedule text
    const getTimingDisplay = () => {
        if (campaignData.scheduleType === 'now') return "Schedule for Now";
        return `${campaignData.scheduleDate} at ${campaignData.scheduleTime.hour}:${campaignData.scheduleTime.minute} ${campaignData.scheduleTime.period}`;
    };

    // Helper to format throttling
    const getThrottlingDisplay = () => {
        if (!campaignData.throttling) return "No limit set";
        return `${campaignData.throttling} messages/minute`; // Screenshot said /hour but step says /minute. UI text says /minute. I'll stick to variable.
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-6xl mx-auto">
            <div className="mb-8">
                <h2 className="text-lg font-bold text-slate-800 mb-1">Preview & Send</h2>
                <p className="text-sm text-slate-500">Review all details before launching your campaign</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Campaign Details Card */}
                <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <h3 className="text-sm font-bold text-slate-800 mb-6 border-b border-slate-100 pb-2">Campaign Details</h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-3 gap-4">
                                <span className="text-xs font-medium text-slate-800 col-span-1">Campaign Name :</span>
                                <span className="text-xs text-slate-500 col-span-2">{campaignData.campaignName || "-"}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <span className="text-xs font-medium text-slate-800 col-span-1">Email :</span>
                                <span className="text-xs text-slate-500 col-span-2">{campaignData.email || "-"}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <span className="text-xs font-medium text-slate-800 col-span-1">Date of created :</span>
                                <span className="text-xs text-slate-500 col-span-2">{campaignData.createdDate}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <span className="text-xs font-medium text-slate-800 col-span-1">Subject :</span>
                                <span className="text-xs text-slate-500 col-span-2">{campaignData.emailSubject || "-"}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <span className="text-xs font-medium text-slate-800 col-span-1">Target Audience :</span>
                                <span className="text-xs text-slate-500 col-span-2">{getAudienceDisplay()}</span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8">
                        <button
                            onClick={onEditCampaign}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-6 py-2 rounded transition-colors w-fit"
                        >
                            Edit Campaign
                        </button>
                    </div>
                </div>

                {/* Schedule & Throttling Card */}
                <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <h3 className="text-sm font-bold text-slate-800 mb-6 border-b border-slate-100 pb-2">Schedule & Throttling</h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-3 gap-4">
                                <span className="text-xs font-medium text-slate-800 col-span-1">Schedule Start :</span>
                                <span className="text-xs text-slate-500 col-span-2">{campaignData.scheduleDate}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <span className="text-xs font-medium text-slate-800 col-span-1">Timing :</span>
                                <span className="text-xs text-slate-500 col-span-2">{getTimingDisplay()}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <span className="text-xs font-medium text-slate-800 col-span-1">Delivery Rate Limit :</span>
                                <span className="text-xs text-slate-500 col-span-2">{getThrottlingDisplay()}</span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8">
                        <button
                            onClick={onEditSchedule}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-6 py-2 rounded transition-colors w-fit"
                        >
                            Edit Schedule
                        </button>
                    </div>
                </div>

                {/* Created By Card */}
                <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm flex flex-col justify-between">
                    <div>
                        <h3 className="text-sm font-bold text-slate-800 mb-6 border-b border-slate-100 pb-2">Created By</h3>
                        <div className="space-y-4">
                            <div className="grid grid-cols-3 gap-4">
                                <span className="text-xs font-medium text-slate-800 col-span-1">Campaign Created By:</span>
                                <span className="text-xs text-slate-500 col-span-2">{campaignData.campaignCreatedBy}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <span className="text-xs font-medium text-slate-800 col-span-1">Email :</span>
                                <span className="text-xs text-slate-500 col-span-2">{campaignData.email}</span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8">
                        <button
                            onClick={onEditCreator}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-6 py-2 rounded transition-colors w-fit"
                        >
                            Edit Creator
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer Navigation */}
            <div className="flex items-center justify-between pt-8 mt-12 border-t border-slate-100">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-slate-600 hover:text-slate-800 text-sm font-medium px-4 py-2 transition-colors"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Back
                </button>
                <button
                    onClick={onLaunch}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-8 py-2.5 text-sm font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                >
                    Launch Campaign
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </button>
            </div>
        </div>
    );
}
