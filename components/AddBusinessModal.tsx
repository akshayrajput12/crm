"use client";

import React, { useState } from "react";

interface AddBusinessModalProps {
    onClose: () => void;
    onSave: (business: any) => void;
}

export default function AddBusinessModal({ onClose, onSave }: AddBusinessModalProps) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        businessName: "",
        contactPerson: "",
        businessAddress: "",
        phoneNumber: "",
        country: "",
        taxId: "",
        registrationNumber: "",
        zipCode: "",
        businessType: ""
    });

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const isIndia = formData.country.toLowerCase() === "india";

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl w-full max-w-[500px] max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="p-6 pb-2">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="text-slate-800">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold text-slate-900">Add New Business</h2>
                    </div>
                    <p className="text-sm text-slate-500">Add your business information to get started</p>
                </div>

                {/* Form Content */}
                <div className="p-6 pt-2 space-y-5">

                    {/* Business Name */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5">Business Name*</label>
                        <input
                            type="text"
                            placeholder="Your Business name"
                            value={formData.businessName}
                            onChange={(e) => handleChange("businessName", e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-xs outline-none focus:border-blue-500 placeholder:text-slate-400 font-normal shadow-sm"
                        />
                    </div>

                    {/* Contact Person */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5">Contact Person*</label>
                        <input
                            type="text"
                            placeholder="Your Business name"
                            value={formData.contactPerson}
                            onChange={(e) => handleChange("contactPerson", e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-xs outline-none focus:border-blue-500 placeholder:text-slate-400 font-normal shadow-sm"
                        />
                    </div>

                    {/* Business Address */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5">Business Address*</label>
                        <input
                            type="text"
                            placeholder="Your Business Address"
                            value={formData.businessAddress}
                            onChange={(e) => handleChange("businessAddress", e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-xs outline-none focus:border-blue-500 placeholder:text-slate-400 font-normal shadow-sm"
                        />
                    </div>

                    {/* Phone Number */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5">Phone Number*</label>
                        <div className="relative">
                            <select
                                value={formData.phoneNumber}
                                onChange={(e) => handleChange("phoneNumber", e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-xs outline-none focus:border-blue-500 text-slate-400 font-normal shadow-sm appearance-none"
                            >
                                <option value="">Select the country where your business is officially registered</option>
                                <option value="+1">+1 (USA)</option>
                                <option value="+91">+91 (India)</option>
                            </select>
                            <span className="absolute right-3 top-2.5 text-slate-400 text-[10px]">▼</span>
                        </div>
                    </div>

                    {/* Country */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5">Country*</label>
                        <div className="relative">
                            <select
                                value={formData.country}
                                onChange={(e) => handleChange("country", e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-xs outline-none focus:border-blue-500 text-slate-700 font-normal shadow-sm appearance-none"
                            >
                                <option value="">Select the country where your business is officially registered</option>
                                <option value="India">India</option>
                                <option value="USA">USA</option>
                            </select>
                            <span className="absolute right-3 top-2.5 text-slate-400 text-[10px]">▼</span>
                        </div>
                    </div>

                    {/* Row: Tax ID / Registration # */}
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-xs font-semibold text-slate-800 mb-1.5">
                                {isIndia ? "GSTIN" : "Primary Tax ID"}
                            </label>
                            <input
                                type="text"
                                placeholder={isIndia ? "22ABJHILL7539" : "Enter your Tax identification Number"}
                                value={formData.taxId}
                                onChange={(e) => handleChange("taxId", e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-xs outline-none focus:border-blue-500 placeholder:text-slate-400 font-normal shadow-sm"
                            />
                            {isIndia && (
                                <p className="text-[10px] text-slate-500 mt-1 leading-tight">Enter your GSTIN (Goods and Services Tax Identification Number)</p>
                            )}
                        </div>
                        <div className="flex-1">
                            <label className="block text-xs font-semibold text-slate-800 mb-1.5">Registration Number</label>
                            <input
                                type="text"
                                placeholder="Your Business Address"
                                value={formData.registrationNumber}
                                onChange={(e) => handleChange("registrationNumber", e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-xs outline-none focus:border-blue-500 placeholder:text-slate-400 font-normal shadow-sm"
                            />
                        </div>
                    </div>

                    {/* ZIP Code */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5">ZIP Code</label>
                        <div className="relative">
                            <select
                                value={formData.zipCode}
                                onChange={(e) => handleChange("zipCode", e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-xs outline-none focus:border-blue-500 text-slate-400 font-normal shadow-sm appearance-none"
                            >
                                <option value="">Enter ZIP Code</option>
                                {/* Mock Options */}
                                <option value="110001">110001</option>
                            </select>
                            <span className="absolute right-3 top-2.5 text-slate-400 text-[10px]">▼</span>
                        </div>
                    </div>

                    {/* Business Type */}
                    <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1.5">Business Type</label>
                        <div className="relative">
                            <select
                                value={formData.businessType}
                                onChange={(e) => handleChange("businessType", e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2.5 text-xs outline-none focus:border-blue-500 text-slate-400 font-normal shadow-sm appearance-none"
                            >
                                <option value="">Select Type</option>
                                <option value="partnership">Partnership</option>
                                <option value="corporation">Corporation</option>
                            </select>
                            <span className="absolute right-3 top-2.5 text-slate-400 text-[10px]">▼</span>
                        </div>
                    </div>

                    {/* Action Bar */}
                    <div className="pt-4">
                        <button
                            onClick={() => onSave(formData)}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-md py-3 text-sm font-semibold transition-colors shadow-sm"
                        >
                            Add Business
                        </button>
                    </div>

                </div>

                {/* Close Button Absolute */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"></path></svg>
                </button>

            </div>
        </div>
    );
}
