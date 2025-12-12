"use client";

import React, { useState } from "react";

interface AddClientModalProps {
    onClose: () => void;
    onSave: (client: any) => void;
}

export default function AddClientModal({ onClose, onSave }: AddClientModalProps) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        businessName: "",
        contactPerson: "",
        email: "",
        address: "",
        country: "",
        businessType: "",
        taxId: "",
        registrationNumber: "",
        accountName: "",
        accountNumber: "",
        swiftCode: "",
        bankName: ""
    });

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
        } else {
            onSave(formData);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl w-full max-w-[600px] max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="p-8 pb-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="text-slate-800">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                <circle cx="9" cy="7" r="4"></circle>
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900">Add New Client</h2>
                    </div>
                    <p className="text-sm text-slate-500">Fill out your information to get started effortlessly</p>
                </div>

                {/* Stepper */}
                <div className="px-16 py-4 flex items-center justify-between relative mb-8">
                    {/* Progress Lines */}
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-200 -z-10 transform -translate-y-1/2 px-20"></div>
                    <div
                        className="absolute top-1/2 left-0 h-[1px] bg-blue-600 -z-10 transform -translate-y-1/2 px-20 transition-all duration-300"
                        style={{ width: step === 1 ? '33%' : step === 2 ? '66%' : '100%' }}
                    ></div>

                    {/* Step 1 */}
                    <div className="flex flex-col items-center bg-white px-2">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors duration-300 ${step >= 1 ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-400 border-slate-300'}`}>
                            1
                        </div>
                        <span className={`text-[10px] font-medium mt-2 absolute top-12 whitespace-nowrap ${step >= 1 ? 'text-slate-800' : 'text-slate-400'}`}>Client Information</span>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col items-center bg-white px-2">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors duration-300 ${step >= 2 ? 'bg-white text-blue-700 border-blue-700' : 'bg-white text-slate-400 border-slate-300'}`}>
                            2
                        </div>
                        <span className={`text-[10px] font-medium mt-2 absolute top-12 whitespace-nowrap ${step >= 2 ? 'text-slate-800' : 'text-slate-400'}`}>Tax & Registration</span>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col items-center bg-white px-2">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors duration-300 ${step >= 3 ? 'bg-white text-slate-700 border-slate-400' : 'bg-white text-slate-400 border-slate-300'}`}>
                            3
                        </div>
                        <span className={`text-[10px] font-medium mt-2 absolute top-12 whitespace-nowrap ${step >= 3 ? 'text-slate-800' : 'text-slate-400'}`}>Bank Details</span>
                    </div>
                </div>

                {/* Step Content */}
                <div className="p-8 pt-4">

                    {/* Step 1: Client Information */}
                    {step === 1 && (
                        <div className="space-y-5 animate-in slide-in-from-right-8 duration-300">
                            <h3 className="text-sm font-bold text-slate-700 border-b border-transparent mb-2 hidden">Client Information</h3>

                            <div>
                                <label className="block text-sm text-slate-800 mb-2">Business Name*</label>
                                <input type="text" placeholder="Your Business name" value={formData.businessName} onChange={e => handleChange('businessName', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400/80" />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-800 mb-2">Contact Person*</label>
                                <input type="text" placeholder="John Doe" value={formData.contactPerson} onChange={e => handleChange('contactPerson', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400/80" />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-800 mb-2">Email Address</label>
                                <input type="text" placeholder="John Doe@gmail.com" value={formData.email} onChange={e => handleChange('email', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400/80" />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-800 mb-2">Address*</label>
                                <input type="text" placeholder="John Doe@gmail.com" value={formData.address} onChange={e => handleChange('address', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400/80" />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-800 mb-2">Select Country</label>
                                <div className="relative">
                                    <select value={formData.country} onChange={e => handleChange('country', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 text-slate-500 appearance-none">
                                        <option value=""></option>
                                        <option value="India">India</option>
                                        <option value="USA">USA</option>
                                    </select>
                                    <span className="absolute right-4 top-3.5 text-slate-400 text-xs">▼</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm text-slate-800 mb-2">Business Type</label>
                                <div className="relative">
                                    <select value={formData.businessType} onChange={e => handleChange('businessType', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 text-slate-500 appearance-none">
                                        <option value=""></option>
                                        <option value="llc">LLC</option>
                                        <option value="corporation">Corporation</option>
                                    </select>
                                    <span className="absolute right-4 top-3.5 text-slate-400 text-xs">▼</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Tax & Registration */}
                    {step === 2 && (
                        <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
                            <h3 className="text-base font-bold text-slate-600 border-b border-slate-200 pb-1 mb-4 inline-block">Tax & Registration</h3>

                            <div>
                                <label className="block text-sm text-slate-800 mb-2">Tax Identification number</label>
                                <input type="text" placeholder="Enter VAT/GSTIN/EIN number" value={formData.taxId} onChange={e => handleChange('taxId', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400/80" />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-800 mb-2">Registration Number</label>
                                <input type="text" placeholder="Company registration number" value={formData.registrationNumber} onChange={e => handleChange('registrationNumber', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400/80" />
                            </div>
                        </div>
                    )}

                    {/* Step 3: Bank Details */}
                    {step === 3 && (
                        <div className="space-y-6 animate-in slide-in-from-right-8 duration-300">
                            <h3 className="text-base font-bold text-slate-600 border-b border-slate-200 pb-1 mb-4 inline-block">Bank Details</h3>

                            <div>
                                <label className="block text-sm text-slate-800 mb-2">Account Name</label>
                                <input type="text" placeholder="John Doe" value={formData.accountName} onChange={e => handleChange('accountName', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400/80" />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-800 mb-2">Account Number</label>
                                <input type="text" placeholder="238927473248092" value={formData.accountNumber} onChange={e => handleChange('accountNumber', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400/80" />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-800 mb-2">SWIFT/BIC/IFSC Code</label>
                                <input type="text" placeholder="HBUKGB4B" value={formData.swiftCode} onChange={e => handleChange('swiftCode', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400/80" />
                            </div>
                            <div>
                                <label className="block text-sm text-slate-800 mb-2">Bank Name</label>
                                <input type="text" placeholder="Barclays Bank" value={formData.bankName} onChange={e => handleChange('bankName', e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 text-sm outline-none focus:border-blue-500 placeholder:text-slate-400/80" />
                            </div>
                        </div>
                    )}

                    {/* Footer Action */}
                    <div className="pt-8 flex justify-center">
                        <button
                            onClick={handleNext}
                            className="bg-blue-600 hover:bg-blue-700 text-white rounded-md py-3 px-12 text-base font-medium transition-colors shadow-sm flex items-center gap-2 min-w-[200px] justify-center"
                        >
                            {step === 3 ? "Add Client" : "Next"}
                            <span className="text-xl leading-none">→</span>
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
