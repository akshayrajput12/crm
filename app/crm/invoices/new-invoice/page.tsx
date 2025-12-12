"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getCurrentUser } from "../../../../data/users";
import { getUserBusinesses, getUserClients, Business, Client } from "../../../../data/invoiceData";
import AddBusinessModal from "../../../../components/AddBusinessModal";
import AddClientModal from "../../../../components/AddClientModal";

export default function NewInvoicePage() {
    const [businesses, setBusinesses] = useState<Business[]>([]);
    const [clients, setClients] = useState<Client[]>([]);
    const [loading, setLoading] = useState(true);

    const [selectedBusiness, setSelectedBusiness] = useState<string>("");
    const [selectedClient, setSelectedClient] = useState<string>("");

    // Modal State
    const [isAddBusinessModalOpen, setIsAddBusinessModalOpen] = useState(false);

    // Invoice Items State
    const [invoiceItems, setInvoiceItems] = useState([
        { id: '1', description: '', quantity: 1, unitPrice: 0 }
    ]);

    const handleAddItem = () => {
        setInvoiceItems([...invoiceItems, { id: Date.now().toString(), description: '', quantity: 1, unitPrice: 0 }]);
    };

    const handleRemoveItem = (id: string) => {
        setInvoiceItems(invoiceItems.filter(item => item.id !== id));
    };

    const handleUpdateItem = (id: string, field: string, value: any) => {
        setInvoiceItems(invoiceItems.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        ));
    };

    const handleDuplicateItem = () => {
        if (invoiceItems.length > 0) {
            const lastItem = invoiceItems[invoiceItems.length - 1];
            setInvoiceItems([...invoiceItems, { ...lastItem, id: Date.now().toString() }]);
        }
    };

    const calculateSubtotal = () => {
        return invoiceItems.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
    };

    const subtotal = calculateSubtotal();
    const tax = subtotal * 0.1; // 10% Tax
    const total = subtotal + tax;

    const handleSaveBusiness = (businessData: any) => {
        // Logic to save business (e.g., call API or update local state)
        console.log("Saving business", businessData);
        // For demo: add to list
        const newBusiness = { id: Date.now().toString(), name: businessData.businessName };
        setBusinesses([...businesses, newBusiness]);
        setSelectedBusiness(newBusiness.id);
        setIsAddBusinessModalOpen(false);
    };

    // Add Client Modal State
    const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);

    const handleSaveClient = (clientData: any) => {
        console.log("Saving client", clientData);
        // For demo: add to list
        const newClient = { id: Date.now().toString(), name: clientData.businessName || clientData.contactPerson, email: clientData.email };
        setClients([...clients, newClient]);
        setSelectedClient(newClient.id);
        setIsAddClientModalOpen(false);
    };

    useEffect(() => {
        const currentUser = getCurrentUser();
        const userId = currentUser ? currentUser.id : "u_1";

        const fetchData = async () => {
            const [bData, cData] = await Promise.all([
                getUserBusinesses(userId),
                getUserClients(userId)
            ]);
            setBusinesses(bData);
            setClients(cData);
            setLoading(false);
        };

        fetchData();
    }, []);

    return (
        <div className="p-6 md:p-8 w-full max-w-[1600px] mx-auto min-h-screen bg-slate-50 font-sans text-slate-800">

            {/* Header & Breadcrumbs */}
            <div className="mb-6">
                <h1 className="text-xl font-bold text-slate-900 mb-1">Invoices</h1>
                <div className="flex items-center gap-2 text-[11px] text-slate-500 font-normal">
                    <span>Dashboard</span>
                    <span className="text-slate-400">›</span>
                    <span>Invoices</span>
                    <span className="text-slate-400">›</span>
                </div>
            </div>

            {/* Top Navigation Bar */}
            <div className="bg-white border border-slate-200 rounded-lg p-1.5 mb-6 flex items-center gap-6 px-4">
                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 bg-blue-100/50 text-blue-600 px-3 py-1.5 rounded textxs font-semibold hover:bg-blue-100 transition-colors">
                        <span className="text-sm leading-none font-bold">+</span>
                        <span className="text-xs">New Invoice</span>
                    </button>
                    <Link href="/crm/invoices/history" className="text-xs text-slate-500 hover:text-slate-800 font-medium">Invoices History</Link>
                    <Link href="/crm/invoices/summary" className="text-xs text-slate-500 hover:text-slate-800 font-medium">Invoices Summary</Link>
                </div>
            </div>

            {/* Create/Preview Toggle Section */}
            <div className="mb-6">
                <div className="inline-flex bg-slate-200/60 p-1 rounded-full">
                    <button className="flex items-center gap-2 px-4 py-1.5 bg-white shadow-sm rounded-full text-xs font-semibold text-slate-800">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                        Create New Invoice
                    </button>
                    <button className="flex items-center gap-2 px-4 py-1.5 text-slate-500 text-xs font-medium hover:text-slate-700 rounded-full">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                        Preview
                    </button>
                </div>
            </div>

            {/* Main Content Card (No border/bg container, just sections as per image cleanliness) */}
            <div className="bg-white border border-slate-200 rounded-lg p-8 shadow-sm">

                {/* Top Section: Details & Logo */}
                <div className="flex flex-col lg:flex-row gap-8 mb-10">

                    {/* Invoice Details */}
                    <div className="flex-1 p-6 border border-dashed border-slate-300 rounded-lg">
                        <div className="flex gap-6 mb-6">
                            <div className="flex-1">
                                <label className="block text-xs font-medium text-slate-600 mb-2">Invoice Number</label>
                                <input type="text" placeholder="Enter Invoice No" className="w-full bg-slate-50 border border-slate-100 rounded px-3 py-2.5 text-xs outline-none focus:border-blue-400 placeholder:text-slate-300 transition-all font-normal" />
                            </div>
                            <div className="flex-1">
                                <label className="block text-xs font-medium text-slate-600 mb-2">Invoice Date</label>
                                <input type="text" placeholder="Enter Date" className="w-full bg-slate-50 border border-slate-100 rounded px-3 py-2.5 text-xs outline-none focus:border-blue-400 placeholder:text-slate-300 transition-all font-normal" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-2">Due Date</label>
                            <div className="relative w-1/2">
                                <input type="text" placeholder="Enter Due Date" className="w-full bg-slate-50 border border-slate-100 rounded px-3 py-2.5 text-xs outline-none focus:border-blue-400 placeholder:text-slate-300 transition-all font-normal" />
                                <span className="absolute right-3 top-2.5 text-slate-300 text-[10px]">📅</span>
                            </div>
                        </div>
                    </div>

                    {/* Logo Upload */}
                    <div className="flex-1 border border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center p-6 text-center bg-white min-h-[160px]">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white mb-3 shadow-sm">
                            <span className="text-lg font-medium leading-none mb-0.5">+</span>
                        </div>
                        <h3 className="text-sm font-semibold text-slate-700 mb-1">Add Your Logo</h3>
                        <p className="text-[11px] text-slate-400 flex items-center gap-1">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-400"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                            Drag & Drop or <span className="text-blue-500 cursor-pointer hover:underline">Choose files</span> to upload
                        </p>
                    </div>
                </div>

                {/* From Section */}
                <div className="mb-10">
                    <h3 className="text-base font-bold text-slate-800 mb-4">From</h3>
                    <div className="border border-slate-200 rounded-lg overflow-hidden flex flex-col">
                        <div className="bg-white border-b border-slate-200 px-4 py-2 flex items-center justify-between h-10">
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-bold text-slate-800">Business details</span>
                                <span className="text-slate-300 text-xs">|</span>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-slate-500">Select Business</span>
                                    <select
                                        className="bg-slate-100 border border-slate-200 rounded px-2 py-0.5 text-[10px] text-slate-500 outline-none w-32 appearance-none cursor-pointer"
                                        value={selectedBusiness}
                                        onChange={(e) => setSelectedBusiness(e.target.value)}
                                    >
                                        <option value="">Choose a Business</option>
                                        {businesses.map(b => (
                                            <option key={b.id} value={b.id}>{b.name}</option>
                                        ))}
                                    </select>
                                    <span className="text-[8px] text-slate-400">▼</span>
                                </div>
                            </div>
                            {selectedBusiness && (
                                <button className="flex items-center gap-1 text-blue-600 text-[10px] font-medium hover:underline">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                    Edit
                                </button>
                            )}
                        </div>

                        {!selectedBusiness ? (
                            <div className="p-14 flex flex-col items-center justify-center text-center bg-white min-h-[200px]">
                                <div className="mb-4 text-slate-300">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                                        <line x1="9" y1="2" x2="9" y2="22"></line>
                                        <line x1="15" y1="2" x2="15" y2="22"></line>
                                        <line x1="4" y1="8" x2="20" y2="8"></line>
                                        <line x1="4" y1="16" x2="20" y2="16"></line>
                                        <path d="M12 2v20"></path>
                                    </svg>
                                </div>
                                <p className="text-xs text-slate-400 mb-2">No business selected. Add a new business or select from existing ones.</p>
                            </div>
                        ) : (
                            <div className="p-6 bg-slate-50/50">
                                {businesses.find(b => b.id === selectedBusiness) && (
                                    <div className="grid grid-cols-2 gap-y-4 text-xs">
                                        <div className="text-slate-500">Your Company or Name</div>
                                        <div className="text-right font-medium text-slate-800">{businesses.find(b => b.id === selectedBusiness)?.name}</div>

                                        <div className="text-slate-500">Address</div>
                                        <div className="text-right font-medium text-slate-800">{businesses.find(b => b.id === selectedBusiness)?.address || "Lewes"}</div>

                                        <div className="text-slate-500">IGST</div>
                                        <div className="text-right font-medium text-slate-800">YHK85J830L</div>
                                    </div>
                                )}
                            </div>
                        )}


                        {!selectedBusiness && (
                            /* Bottom Blue Button Bar */
                            <button
                                onClick={() => setIsAddBusinessModalOpen(true)}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 flex items-center justify-center gap-2 transition-colors"
                            >
                                <div className="bg-white text-blue-600 rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold">+</div>
                                <span className="text-sm font-medium">Add New Business</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Billed To Section */}
                <div className="mb-10">
                    <h3 className="text-base font-bold text-slate-800 mb-4">Billed To</h3>
                    <div className="border border-slate-200 rounded-lg overflow-hidden flex flex-col">
                        <div className="bg-white border-b border-slate-200 px-4 py-2 flex items-center justify-between h-10">
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-bold text-slate-800">Client's Details</span>
                                <span className="text-slate-300 text-xs">|</span>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-slate-500">Select Client</span>
                                    <select
                                        className="bg-slate-100 border border-slate-200 rounded px-2 py-0.5 text-[10px] text-slate-500 outline-none w-32 appearance-none cursor-pointer"
                                        value={selectedClient}
                                        onChange={(e) => setSelectedClient(e.target.value)}
                                    >
                                        <option value="">Choose a Client</option>
                                        {clients.map(c => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                    <span className="text-[8px] text-slate-400">▼</span>
                                </div>
                            </div>
                            {selectedClient && (
                                <button className="flex items-center gap-1 text-blue-600 text-[10px] font-medium hover:underline">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                    Edit
                                </button>
                            )}
                        </div>

                        {!selectedClient ? (
                            <div className="p-14 flex flex-col items-center justify-center text-center bg-white min-h-[200px]">
                                <div className="mb-4 text-slate-300">
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="9" cy="7" r="4"></circle>
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                    </svg>
                                </div>
                                <p className="text-xs text-slate-400 mb-2">No Client selected. Add a new Client or select from existing ones.</p>
                            </div>
                        ) : (
                            <div className="p-6 bg-slate-50/50">
                                {clients.find(c => c.id === selectedClient) && (
                                    <div className="grid grid-cols-2 gap-y-4 text-xs">
                                        <div className="text-slate-500">Client Company or Name</div>
                                        <div className="text-right font-medium text-slate-800">{clients.find(c => c.id === selectedClient)?.name}</div>

                                        <div className="text-slate-500">Address</div>
                                        <div className="text-right font-medium text-slate-800">Lewes</div>
                                    </div>
                                )}
                            </div>
                        )}


                        {!selectedClient && (
                            /* Bottom Blue Button Bar */
                            <button
                                onClick={() => setIsAddClientModalOpen(true)}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 flex items-center justify-center gap-2 transition-colors"
                            >
                                <div className="bg-white text-blue-600 rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold">+</div>
                                <span className="text-sm font-medium">Add New Client</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Invoice Items & Terms - Only show if both Business and Client are selected */}
                {selectedBusiness && selectedClient && (
                    <>
                        {/* Invoice Items Section */}
                        <div className="mb-10 animate-in slide-in-from-bottom-4 duration-500">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-base font-bold text-slate-800">Invoice items</h3>
                                <button
                                    onClick={handleAddItem}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded text-xs font-semibold flex items-center gap-2"
                                >
                                    <span>+</span> Add Item
                                </button>
                            </div>

                            <div className="border border-slate-200 rounded-lg overflow-hidden bg-white">
                                <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-200 bg-white text-xs font-bold text-slate-700">
                                    <div className="col-span-5">Description</div>
                                    <div className="col-span-2">Quantity</div>
                                    <div className="col-span-2">Unit Price</div>
                                    <div className="col-span-2">Amount</div>
                                    <div className="col-span-1 text-center">Actions</div>
                                </div>
                                <div className="p-4 bg-slate-50/30 space-y-2">
                                    {invoiceItems.map((item) => (
                                        <div key={item.id} className="grid grid-cols-12 gap-4 items-center">
                                            <div className="col-span-5">
                                                <input
                                                    type="text"
                                                    placeholder="Item Description"
                                                    value={item.description}
                                                    onChange={(e) => handleUpdateItem(item.id, 'description', e.target.value)}
                                                    className="w-full bg-slate-100 border-none rounded px-3 py-2 text-xs text-slate-600 placeholder:text-slate-400 outline-none"
                                                />
                                            </div>
                                            <div className="col-span-2">
                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={item.quantity}
                                                    onChange={(e) => handleUpdateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
                                                    className="w-full bg-slate-100 border-none rounded px-3 py-2 text-xs text-slate-600 outline-none font-medium"
                                                />
                                            </div>
                                            <div className="col-span-2">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    value={item.unitPrice}
                                                    onChange={(e) => handleUpdateItem(item.id, 'unitPrice', parseFloat(e.target.value) || 0)}
                                                    className="w-full bg-slate-100 border-none rounded px-3 py-2 text-xs text-slate-600 outline-none font-medium"
                                                />
                                            </div>
                                            <div className="col-span-2">
                                                <span className="text-xs font-medium text-slate-700 pl-2">
                                                    ${(item.quantity * item.unitPrice).toFixed(2)}
                                                </span>
                                            </div>
                                            <div className="col-span-1 flex justify-center">
                                                <button
                                                    onClick={() => handleRemoveItem(item.id)}
                                                    className="text-red-500 hover:text-red-700 p-1"
                                                >
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="flex justify-end mt-4">
                                        <button
                                            onClick={handleDuplicateItem}
                                            className="flex items-center gap-2 text-slate-500 text-xs font-medium hover:text-slate-700"
                                        >
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                                            Duplicate
                                        </button>
                                    </div>
                                </div>

                                <div className="p-6 bg-white border-t border-slate-200">
                                    <div className="flex justify-end">
                                        <div className="w-64 space-y-2">
                                            <div className="flex justify-between text-xs">
                                                <span className="font-semibold text-slate-700">Subtotal:</span>
                                                <span className="font-semibold text-slate-800">${subtotal.toFixed(2)}</span>
                                            </div>
                                            <div className="flex justify-between text-xs pb-3 border-b border-slate-100">
                                                <span className="font-semibold text-slate-700">Tax (10%):</span>
                                                <span className="font-semibold text-slate-800">${tax.toFixed(2)}</span>
                                            </div>
                                            <div className="flex justify-between text-sm pt-1">
                                                <span className="font-bold text-slate-800">Total USD:</span>
                                                <span className="font-bold text-slate-800">${total.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Terms and Conditions */}
                        <div className="bg-slate-50 rounded-lg p-6 border border-slate-200 animate-in slide-in-from-bottom-4 duration-500 delay-100">
                            <div className="flex items-center gap-2 mb-4">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-800"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                <h3 className="text-sm font-bold text-slate-800">Terms & Conditions</h3>
                            </div>
                            <p className="text-[10px] text-slate-500 mb-2">Add Terms & condition for Your Invoice</p>
                            <textarea
                                className="w-full bg-white border border-slate-200 rounded-lg p-3 text-xs outline-none focus:border-blue-400 placeholder:text-slate-300 min-h-[100px] resize-none"
                                placeholder="Enter Your Terms & Condition here..."
                            ></textarea>
                            <p className="text-[9px] text-slate-400 mt-2">*These terms will appear at the bottom of your invoice</p>
                        </div>
                    </>
                )}
            </div>

            {/* Modals */}
            {isAddBusinessModalOpen && (
                <AddBusinessModal
                    onClose={() => setIsAddBusinessModalOpen(false)}
                    onSave={handleSaveBusiness}
                />
            )}
            {isAddClientModalOpen && (
                <AddClientModal
                    onClose={() => setIsAddClientModalOpen(false)}
                    onSave={handleSaveClient}
                />
            )}

            {/* Modals */}
            {isAddBusinessModalOpen && (
                <AddBusinessModal
                    onClose={() => setIsAddBusinessModalOpen(false)}
                    onSave={handleSaveBusiness}
                />
            )}

        </div>
    );
}
