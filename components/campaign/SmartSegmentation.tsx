import React, { useState } from "react";

interface SmartSegmentationProps {
    onNext: () => void;
    onBack: () => void;
}

export default function SmartSegmentation({ onNext, onBack }: SmartSegmentationProps) {
    const [openSection, setOpenSection] = useState<string | null>('demographics');

    // Form State
    const [demographics, setDemographics] = useState({ age: "", gender: "", location: "" });
    const [leadStatuses, setLeadStatuses] = useState<string[]>(['new_leads']); // 'new_leads' initially selected as per Image 3
    const [engagement, setEngagement] = useState({
        emailEngagement: false, // Is the dropdown open?
        websiteVisits: false, // Is 'Website Visits' selected?
        emailActions: [] as string[] // ['opened', 'clicked', 'replied']
    });

    const toggleSection = (section: string) => {
        setOpenSection(openSection === section ? null : section);
    };

    const toggleLeadStatus = (status: string) => {
        setLeadStatuses(prev =>
            prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
        );
    };

    const toggleEmailAction = (action: string) => {
        setEngagement(prev => ({
            ...prev,
            emailActions: prev.emailActions.includes(action)
                ? prev.emailActions.filter(a => a !== action)
                : [...prev.emailActions, action]
        }));
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-6 max-w-4xl">
            <div className="space-y-4 min-h-[400px]">

                {/* 1. Demographics Accordion */}
                <div className={`border transition-colors duration-200 rounded-lg overflow-hidden ${openSection === 'demographics' ? 'border-blue-100 bg-blue-50/10' : 'border-slate-200 bg-white'}`}>
                    <button
                        onClick={() => toggleSection('demographics')}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                    >
                        <span className="text-sm font-semibold text-slate-800">Demographics</span>
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className={`text-slate-500 transition-transform duration-200 ${openSection === 'demographics' ? 'rotate-180' : ''}`}
                        >
                            <path d="M6 9l6 6 6-6" />
                        </svg>
                    </button>
                    {openSection === 'demographics' && (
                        <div className="p-5 pt-0 animate-in slide-in-from-top-2 duration-200">
                            <div className="grid grid-cols-3 gap-6">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-slate-700">Age</label>
                                    <input
                                        type="text"
                                        placeholder="e.g., 25"
                                        value={demographics.age}
                                        onChange={(e) => setDemographics({ ...demographics, age: e.target.value })}
                                        className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded text-xs text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition-all placeholder:text-slate-400"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-slate-700">Gender</label>
                                    <input
                                        type="text"
                                        placeholder="Male"
                                        value={demographics.gender}
                                        onChange={(e) => setDemographics({ ...demographics, gender: e.target.value })}
                                        className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded text-xs text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition-all placeholder:text-slate-400"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-medium text-slate-700">Location</label>
                                    <input
                                        type="text"
                                        placeholder="India"
                                        value={demographics.location}
                                        onChange={(e) => setDemographics({ ...demographics, location: e.target.value })}
                                        className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded text-xs text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition-all placeholder:text-slate-400"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* 2. Lead Status Accordion */}
                <div className={`border transition-colors duration-200 rounded-lg overflow-hidden ${openSection === 'leadStatus' ? 'border-blue-100 bg-blue-50/10' : 'border-slate-200 bg-white'}`}>
                    <button
                        onClick={() => toggleSection('leadStatus')}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                    >
                        <span className="text-sm font-semibold text-slate-800">Lead Status</span>
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className={`text-slate-500 transition-transform duration-200 ${openSection === 'leadStatus' ? 'rotate-180' : ''}`}
                        >
                            <path d="M6 9l6 6 6-6" />
                        </svg>
                    </button>
                    {openSection === 'leadStatus' && (
                        <div className="p-5 pt-0 animate-in slide-in-from-top-2 duration-200 space-y-3">
                            {[
                                { id: 'new_leads', label: 'New Leads' },
                                { id: 'qualified_leads', label: 'Qualified Leads' },
                                { id: 'total_leads', label: 'Total Leads' }
                            ].map((status) => (
                                <div
                                    key={status.id}
                                    onClick={() => toggleLeadStatus(status.id)}
                                    className={`group flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all duration-200 ${leadStatuses.includes(status.id) ? 'bg-blue-50/30 border-blue-200' : 'bg-slate-50 border-slate-100 hover:border-blue-200 hover:bg-slate-100'}`}
                                >
                                    <span className="text-xs font-medium text-slate-700 group-hover:text-blue-700 transition-colors">{status.label}</span>
                                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${leadStatuses.includes(status.id) ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300'}`}>
                                        {leadStatuses.includes(status.id) && (
                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white">
                                                <polyline points="20 6 9 17 4 12"></polyline>
                                            </svg>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* 3. Engagement Metrics Accordion */}
                <div className={`border transition-colors duration-200 rounded-lg overflow-hidden ${openSection === 'engagement' ? 'border-blue-100 bg-blue-50/10' : 'border-slate-200 bg-white'}`}>
                    <button
                        onClick={() => toggleSection('engagement')}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                    >
                        <span className="text-sm font-semibold text-slate-800">Engagement Metrics</span>
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className={`text-slate-500 transition-transform duration-200 ${openSection === 'engagement' ? 'rotate-180' : ''}`}
                        >
                            <path d="M6 9l6 6 6-6" />
                        </svg>
                    </button>
                    {openSection === 'engagement' && (
                        <div className="p-5 pt-0 animate-in slide-in-from-top-2 duration-200">
                            <div className="flex items-start gap-4">
                                {/* Email Engagement Dropdown */}
                                <div className="w-1/2">
                                    <button
                                        onClick={() => setEngagement(prev => ({ ...prev, emailEngagement: !prev.emailEngagement }))}
                                        className="w-full flex items-center justify-between px-3 py-2.5 bg-slate-50 border border-slate-200 rounded text-xs text-slate-700 hover:border-blue-300 hover:bg-blue-50/20 transition-colors"
                                    >
                                        <span>Email Engagement</span>
                                        <svg
                                            width="12"
                                            height="12"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            className={`text-slate-400 transition-transform duration-200 ${engagement.emailEngagement ? 'rotate-180' : ''}`}
                                        >
                                            <path d="M6 9l6 6 6-6" />
                                        </svg>
                                    </button>

                                    {engagement.emailEngagement && (
                                        <div className="mt-2 pl-2 space-y-2 animate-in slide-in-from-top-1 duration-150">
                                            {[
                                                { id: 'opened', label: 'Opened Email' },
                                                { id: 'clicked', label: 'Clicked Link' },
                                                { id: 'replied', label: 'Replied Email' }
                                            ].map((action) => (
                                                <div
                                                    key={action.id}
                                                    onClick={() => toggleEmailAction(action.id)}
                                                    className="flex items-center gap-2 cursor-pointer group"
                                                >
                                                    <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-all ${engagement.emailActions.includes(action.id) ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300 group-hover:border-blue-400'}`}>
                                                        {engagement.emailActions.includes(action.id) && (
                                                            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" className="text-white">
                                                                <polyline points="20 6 9 17 4 12"></polyline>
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span className="text-xs text-slate-600 group-hover:text-slate-800">{action.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Website Visits Toggle */}
                                <div className="w-1/2">
                                    <button
                                        onClick={() => setEngagement(prev => ({ ...prev, websiteVisits: !prev.websiteVisits }))}
                                        className={`w-full flex items-center justify-between px-3 py-2.5 border rounded text-xs transition-colors ${engagement.websiteVisits ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-300'}`}
                                    >
                                        <span>Website Visits</span>
                                        <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-all ${engagement.websiteVisits ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300'}`}>
                                            {engagement.websiteVisits && (
                                                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" className="text-white">
                                                    <polyline points="20 6 9 17 4 12"></polyline>
                                                </svg>
                                            )}
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer Navigation */}
            <div className="flex items-center justify-between pt-8 mt-4">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-slate-600 hover:text-slate-800 text-sm font-medium px-4 py-2 transition-colors"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Back
                </button>
                <button
                    onClick={onNext}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-8 py-2.5 text-sm font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                >
                    Next
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </button>
            </div>
        </div>
    );
}
