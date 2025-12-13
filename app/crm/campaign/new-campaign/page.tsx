"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getCurrentUser } from "../../../../data/users";
import StartCampaignStep from "../../../../components/campaign/StartCampaignStep";
import TargetAudienceStep from "../../../../components/campaign/TargetAudienceStep";
import GenerateEmailStep from "../../../../components/campaign/GenerateEmailStep";
import ScheduleStep from "../../../../components/campaign/ScheduleStep";
import PreviewAndSendStep from "../../../../components/campaign/PreviewAndSendStep";
import CampaignStatusStep from "../../../../components/campaign/CampaignStatusStep";

export interface CampaignData {
    // Step 1: Start
    campaignName: string;
    campaignType: string;
    createdDate: string;
    campaignCreatedBy: string;
    email: string;

    // Step 2: Target Audience
    audienceFileName: string | null;
    audienceFilters: {
        search: string;
        status: string;
        continent: string;
        country: string;
        state: string;
        city: string;
        zip: string;
    };
    audienceCount: number;

    // Step 3: Generate Email
    emailSubject: string;
    emailBody: string;
    emailImage: string | null;

    // Step 4: Schedule
    scheduleType: 'now' | 'later';
    scheduleDate: string;
    scheduleTime: {
        hour: string;
        minute: string;
        period: string;
    };
    throttling: string | null;
}

export default function NewCampaignPage() {
    const [user, setUser] = useState<{ name: string, email: string } | null>(null);
    const [currentStep, setCurrentStep] = useState(1);

    // Global Campaign State
    const [campaignData, setCampaignData] = useState<CampaignData>({
        campaignName: "",
        campaignType: "",
        createdDate: new Date().toISOString().split('T')[0],
        campaignCreatedBy: "",
        email: "",
        audienceFileName: null,
        audienceFilters: {
            search: "",
            status: "",
            continent: "",
            country: "",
            state: "",
            city: "",
            zip: ""
        },
        audienceCount: 0,
        emailSubject: "",
        emailBody: `<div class="text-sm text-slate-600"><p>Hello [Name],</p><br/><p>We are excited to announce our latest product launch!...</p><br/><p>Best regards,</p><p>The Team</p></div>`,
        emailImage: null,
        scheduleType: 'now',
        scheduleDate: "Oct 04, 2025",
        scheduleTime: { hour: "09", minute: "11", period: "AM" },
        throttling: null
    });

    useEffect(() => {
        const currentUser = getCurrentUser();
        if (currentUser) {
            setUser(currentUser);
            setCampaignData(prev => ({
                ...prev,
                campaignCreatedBy: currentUser.name,
                email: currentUser.email
            }));
        } else {
            setCampaignData(prev => ({
                ...prev,
                campaignCreatedBy: "Amanda",
                email: "amanda@example.com"
            }));
        }
    }, []);

    // Generic updater
    const updateCampaignData = (updates: Partial<CampaignData>) => {
        setCampaignData(prev => ({ ...prev, ...updates }));
    };

    const handleNextStep = () => {
        setCurrentStep(prev => prev + 1);
    };

    const steps = [
        { id: 1, label: "Start Campaign", icon: "megaphone", status: currentStep >= 1 ? "active" : "pending" },
        { id: 2, label: "Target Audience", icon: "users", status: currentStep >= 2 ? "active" : "pending" },
        { id: 3, label: "Generate Email", icon: "mail", status: currentStep >= 3 ? "active" : "pending" },
        { id: 4, label: "Schedule", icon: "calendar", status: currentStep >= 4 ? "active" : "pending" },
        { id: 5, label: "Preview & Send", icon: "send", status: currentStep >= 5 ? "active" : "pending" },
        { id: 6, label: "Campaign Status", icon: "check", status: currentStep >= 6 ? "active" : "pending" },
    ];

    return (
        <div className="p-6 md:p-8 w-full max-w-[1600px] mx-auto min-h-screen bg-white font-sans text-slate-800">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900 mb-1">Campaign Builder</h1>
                <p className="text-xs text-slate-500">Start your campaign with precision targeting and smart segmentation.</p>
            </div>

            {/* Navigation Tabs */}
            <div className="flex bg-slate-100 p-1 rounded-lg w-fit mb-12">
                <button className="px-6 py-2 rounded-md text-xs font-semibold bg-white shadow-sm text-slate-800 flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                    Build a new Campaign
                </button>
                <Link href="/crm/campaign/history" className="px-6 py-2 rounded-md text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    Campaign History
                </Link>
                <Link href="/crm/campaign/active" className="px-6 py-2 rounded-md text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    Active Campaign
                </Link>
            </div>

            {/* Main Content Area */}
            <div className="border border-slate-200 rounded-xl p-8 min-h-[600px] shadow-sm">

                {/* Stepper */}
                <div className="flex items-center justify-between px-10 mb-16 relative">
                    {/* Connecting Line */}
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-200 -z-0 transform -translate-y-1/2 px-20"></div>

                    {steps.map((step) => (
                        <div key={step.id} className="relative z-10 flex flex-col items-center gap-3 bg-white px-2">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md transition-colors duration-300 ${step.id <= currentStep ? 'bg-blue-600' : 'bg-slate-300'
                                }`}>
                                {step.icon === "megaphone" && (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                )}
                                {step.icon === "users" && (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                                )}
                                {step.icon === "mail" && (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                )}
                                {step.icon === "calendar" && (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                )}
                                {step.icon === "send" && (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                                )}
                                {step.icon === "check" && (
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                )}
                            </div>
                            <span className={`text-[10px] font-semibold ${step.id <= currentStep ? 'text-slate-800' : 'text-slate-400'}`}>{step.label}</span>
                        </div>
                    ))}
                </div>

                {/* Content Rendered Based on Step */}
                <div className="border-t border-slate-200 pt-8">
                    {currentStep === 1 && (
                        <StartCampaignStep
                            formData={{
                                campaignName: campaignData.campaignName,
                                campaignType: campaignData.campaignType,
                                createdDate: campaignData.createdDate,
                                campaignCreatedBy: campaignData.campaignCreatedBy,
                                email: campaignData.email
                            }}
                            handleChange={(field, value) => updateCampaignData({ [field]: value })}
                            onNext={handleNextStep}
                        />
                    )}
                    {currentStep === 2 && (
                        <TargetAudienceStep
                            data={{
                                audienceFileName: campaignData.audienceFileName,
                                filters: campaignData.audienceFilters
                            }}
                            onUpdate={(updates) => updateCampaignData(updates)}
                            onNext={handleNextStep}
                        />
                    )}
                    {currentStep === 3 && (
                        <GenerateEmailStep
                            data={{
                                emailSubject: campaignData.emailSubject,
                                emailBody: campaignData.emailBody,
                                emailImage: campaignData.emailImage,
                                campaignName: campaignData.campaignName
                            }}
                            onUpdate={(updates) => updateCampaignData(updates)}
                            onNext={handleNextStep}
                            onBack={() => setCurrentStep(2)}
                        />
                    )}
                    {currentStep === 4 && (
                        <ScheduleStep
                            data={{
                                scheduleType: campaignData.scheduleType,
                                date: campaignData.scheduleDate,
                                time: campaignData.scheduleTime,
                                throttling: campaignData.throttling
                            }}
                            onUpdate={(updates) => updateCampaignData(updates)}
                            onNext={handleNextStep}
                            onBack={() => setCurrentStep(3)}
                        />
                    )}
                    {currentStep === 5 && (
                        <PreviewAndSendStep
                            campaignData={campaignData}
                            onLaunch={handleNextStep}
                            onBack={() => setCurrentStep(4)}
                            onEditCampaign={() => setCurrentStep(1)} // Go to Start
                            onEditSchedule={() => setCurrentStep(4)} // Go to Schedule
                            onEditCreator={() => setCurrentStep(1)} // Go to Start
                        />
                    )}
                    {currentStep === 6 && (
                        <CampaignStatusStep />
                    )}
                </div>
            </div>
        </div>
    );
}
