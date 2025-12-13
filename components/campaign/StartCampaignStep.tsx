import React from "react";

interface StartCampaignStepProps {
    formData: any;
    handleChange: (field: string, value: string) => void;
    onNext: () => void;
}

export default function StartCampaignStep({ formData, handleChange, onNext }: StartCampaignStepProps) {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h2 className="text-sm font-bold text-slate-800 mb-1">Tell us About Your Campaign</h2>
                <p className="text-xs text-slate-500">Add key details to define your campaign goals and audience</p>
            </div>

            <div className="space-y-6 max-w-4xl">
                {/* Campaign Name */}
                <div>
                    <label className="block text-xs font-bold text-slate-800 mb-2">Campaign Name</label>
                    <input
                        type="text"
                        placeholder="Product Launch"
                        value={formData.campaignName}
                        onChange={(e) => handleChange("campaignName", e.target.value)}
                        className="w-full bg-slate-50/50 border border-slate-100 rounded-md px-4 py-3 text-xs text-slate-600 outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-300"
                    />
                </div>

                {/* Campaign Created By */}
                <div>
                    <label className="block text-xs font-bold text-slate-800 mb-2">Campaign Created By</label>
                    <input
                        type="text"
                        value={formData.campaignCreatedBy}
                        readOnly
                        className="w-full bg-slate-50/50 border border-slate-100 rounded-md px-4 py-3 text-xs text-slate-600 outline-none placeholder:text-slate-300 cursor-not-allowed"
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="block text-xs font-bold text-slate-800 mb-2">Email</label>
                    <input
                        type="email"
                        value={formData.email}
                        readOnly
                        className="w-full bg-slate-50/50 border border-slate-100 rounded-md px-4 py-3 text-xs text-slate-600 outline-none placeholder:text-slate-300 cursor-not-allowed"
                    />
                </div>

                {/* Campaign Type */}
                <div>
                    <label className="block text-xs font-bold text-slate-800 mb-2">Campaign Type</label>
                    <div className="relative">
                        <select
                            value={formData.campaignType}
                            onChange={(e) => handleChange("campaignType", e.target.value)}
                            className="w-full bg-slate-50/50 border border-slate-100 rounded-md px-4 py-3 text-xs text-slate-600 outline-none focus:border-blue-500 focus:bg-white transition-all appearance-none cursor-pointer"
                        >
                            <option value="">Select Type</option>
                            <option value="marketing">Marketing</option>
                            <option value="sales">Sales</option>
                            <option value="onboarding">Onboarding</option>
                        </select>
                        <span className="absolute right-4 top-3.5 text-blue-500 text-[10px]">▼</span>
                    </div>
                </div>

                {/* Date of Created */}
                <div>
                    <label className="block text-xs font-bold text-slate-800 mb-2">Date of Created</label>
                    <div className="relative">
                        <input
                            type="text"
                            value={formData.createdDate}
                            readOnly
                            className="w-full bg-slate-50/50 border border-slate-100 rounded-md px-4 py-3 text-xs text-slate-600 outline-none cursor-not-allowed"
                        />
                    </div>
                </div>

                {/* Next Button */}
                <div className="flex justify-end pt-4">
                    <button
                        onClick={onNext}
                        className="bg-blue-600 hover:bg-blue-700 text-white rounded-md px-10 py-2.5 text-xs font-medium transition-colors flex items-center gap-2"
                    >
                        Next
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
