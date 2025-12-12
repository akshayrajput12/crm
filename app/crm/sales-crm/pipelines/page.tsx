"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getLeadsData, Lead } from "../../../../data/leadsData";
import { getCurrentUser } from "../../../../data/users";
import { exportToCSV } from "../../../../utils/csvHelper";

export default function MyPipelinesPage() {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
    const [loading, setLoading] = useState(true);

    // Input States (what user types/selects)
    const [filters, setFilters] = useState({
        search: "",
        leadStatus: "",
        continent: "",
        country: "",
        state: "",
        city: "",
        zip: ""
    });

    // Active/Applied Filters (what affects the table)
    const [activeFilters, setActiveFilters] = useState({
        search: "",
        leadStatus: "",
        continent: "",
        country: "",
        state: "",
        city: "",
        zip: ""
    });

    useEffect(() => {
        const currentUser = getCurrentUser();
        const userId = currentUser ? currentUser.id : "u_1";

        const fetchData = async () => {
            const data = await getLeadsData(userId);
            setLeads(data);
            setFilteredLeads(data);
            setLoading(false);
        };

        fetchData();
    }, []);

    // Filter Logic
    useEffect(() => {
        let result = leads;
        const f = activeFilters;

        if (f.search) {
            const term = f.search.toLowerCase();
            result = result.filter(lead =>
                lead.name.toLowerCase().includes(term) ||
                lead.email.toLowerCase().includes(term)
            );
        }
        if (f.leadStatus) {
            result = result.filter(lead => lead.status.toLowerCase() === f.leadStatus.toLowerCase());
        }
        if (f.continent) {
            result = result.filter(lead => lead.continent?.toLowerCase() === f.continent.toLowerCase());
        }
        if (f.country) {
            result = result.filter(lead => lead.country?.toLowerCase() === f.country.toLowerCase());
        }
        if (f.state) {
            result = result.filter(lead => lead.state?.toLowerCase().includes(f.state.toLowerCase()));
        }
        if (f.city) {
            result = result.filter(lead => lead.city?.toLowerCase().includes(f.city.toLowerCase()));
        }
        if (f.zip) {
            result = result.filter(lead => lead.zip?.includes(f.zip));
        }

        setFilteredLeads(result);
    }, [activeFilters, leads]);


    const handleFilterChange = (field: string, value: string) => {
        setFilters(prev => ({ ...prev, [field]: value }));
    };

    const applyFilters = () => {
        setActiveFilters(filters);
    };

    const clearFilters = () => {
        const empty = {
            search: "",
            leadStatus: "",
            continent: "",
            country: "",
            state: "",
            city: "",
            zip: ""
        };
        setFilters(empty);
        setActiveFilters(empty);
    };

    const removeFilter = (key: keyof typeof filters) => {
        const newFilters = { ...filters, [key]: "" };
        const newActive = { ...activeFilters, [key]: "" };
        setFilters(newFilters);
        setActiveFilters(newActive);
    };

    // Helper to check if any filter is active
    const hasActiveFilters = Object.values(activeFilters).some(val => val !== "");

    const tabs = [
        { label: "My Pipelines", href: "/crm/sales-crm/pipelines", active: true },
        { label: "New Leads", href: "/crm/sales-crm/leads", active: false },
        { label: "Total Leads", href: "/crm/sales-crm/total-leads", active: false },
        { label: "Qualified Leads", href: "/crm/sales-crm/qualified-leads", active: false },
        { label: "Leads Summary", href: "/crm/sales-crm/leads-summary", active: false },
    ];

    return (
        <div className="p-6 md:p-8 w-full max-w-[1600px] mx-auto min-h-screen bg-slate-50 font-sans">
            <div className="mb-6">
                <h1 className="text-2xl font-semibold text-slate-800 mb-1">CRM</h1>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-normal">
                    <span>Dashboard</span>
                    <span className="text-slate-400">›</span>
                    <span>All Pipelines</span>
                </div>
            </div>

            <div className="flex items-center gap-1 border-b border-slate-200 mb-6 overflow-x-auto no-scrollbar">
                {tabs.map((tab, index) => (
                    <Link
                        key={index}
                        href={tab.href}
                        className={`px-4 py-2 text-xs font-normal whitespace-nowrap transition-colors relative top-[1px]
                    ${tab.active
                                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50"
                                : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                            }
                `}
                    >
                        {tab.label}
                    </Link>
                ))}
            </div>

            {/* Filter Section */}
            <div className="bg-white rounded-lg border border-slate-200 p-6 mb-6 shadow-sm">
                <div className="mb-6">
                    <h2 className="text-lg font-bold text-slate-800">Filter & Refined Leads</h2>
                    <p className="text-sm text-slate-500 mt-1 font-normal">Customize your lead list by selecting filters</p>
                </div>

                {/* Filter Inputs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <input
                        type="text"
                        placeholder="Search leads by name or Email"
                        value={filters.search}
                        onChange={(e) => handleFilterChange("search", e.target.value)}
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 placeholder:text-slate-400 font-normal transition-all"
                    />
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Lead Status"
                            value={filters.leadStatus}
                            onChange={(e) => handleFilterChange("leadStatus", e.target.value)}
                            className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 font-normal transition-all"
                        />
                    </div>

                    <select
                        value={filters.continent}
                        onChange={(e) => handleFilterChange("continent", e.target.value)}
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-500 outline-none focus:border-blue-500 font-normal transition-all appearance-none"
                    >
                        <option value="">Select Continent</option>
                        <option value="Europe">Europe</option>
                        <option value="North America">North America</option>
                        <option value="Asia">Asia</option>
                    </select>

                    <select
                        value={filters.country}
                        onChange={(e) => handleFilterChange("country", e.target.value)}
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-500 outline-none focus:border-blue-500 font-normal transition-all appearance-none"
                    >
                        <option value="">Country</option>
                        <option value="Germany">Germany</option>
                        <option value="USA">USA</option>
                        <option value="India">India</option>
                    </select>

                    <input
                        type="text"
                        placeholder="Enter State"
                        value={filters.state}
                        onChange={(e) => handleFilterChange("state", e.target.value)}
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 placeholder:text-slate-400 font-normal transition-all"
                    />
                    <input
                        type="text"
                        placeholder="Enter City"
                        value={filters.city}
                        onChange={(e) => handleFilterChange("city", e.target.value)}
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 placeholder:text-slate-400 font-normal transition-all"
                    />
                    <input
                        type="text"
                        placeholder="Enter ZIP Code"
                        value={filters.zip}
                        onChange={(e) => handleFilterChange("zip", e.target.value)}
                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 placeholder:text-slate-400 font-normal transition-all"
                    />
                </div>

                {/* Active Filter Tags Row & Actions */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-6">
                    {/* Tags Area */}
                    <div className="flex flex-wrap items-center gap-2 flex-1 w-full">
                        {Object.entries(activeFilters).map(([key, value]) => {
                            if (!value) return null;
                            let label = key.charAt(0).toUpperCase() + key.slice(1);
                            if (key === 'leadStatus') label = "Status";
                            if (key === 'zip') label = "ZIP";

                            return (
                                <div key={key} className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-700 shadow-sm">
                                    <span className="text-slate-500">{label}:</span>
                                    <span>{value}</span>
                                    <button
                                        onClick={() => removeFilter(key as keyof typeof filters)}
                                        className="ml-1 text-slate-400 hover:text-rose-500 transition-colors"
                                    >
                                        ✕
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                        <button
                            onClick={clearFilters}
                            className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors flex items-center gap-2 min-w-[100px] justify-center"
                        >
                            <span className="text-xs">✕</span> Clear All
                        </button>
                        <button
                            onClick={applyFilters}
                            className="px-5 py-2.5 rounded-lg bg-slate-100 border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-200 transition-colors flex items-center gap-2 min-w-[120px] justify-center"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                            Apply Filter
                        </button>
                        <button
                            onClick={() => exportToCSV(filteredLeads, 'crm-pipelines-export')}
                            className="px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm min-w-[120px] justify-center"
                        >
                            Export CSV <span className="mb-0.5 ml-1">↓</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm min-h-[500px]">
                <div className="p-6 border-b border-slate-100 flex items-center gap-3">
                    <h2 className="text-lg font-bold text-slate-900">Showing</h2>
                    <span className="text-xs text-slate-500 font-medium">
                        {loading ? "..." : `${filteredLeads.length} Total Leads`}
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[900px]">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-6 py-4 text-xs font-semibold text-slate-800 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-800 uppercase tracking-wider">Email</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-800 uppercase tracking-wider">Address</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-800 uppercase tracking-wider">Continent</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-800 uppercase tracking-wider">Country</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-800 uppercase tracking-wider">State</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-800 uppercase tracking-wider">City</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-800 uppercase tracking-wider">ZIP Code</th>
                                <th className="px-6 py-4 text-xs font-semibold text-slate-800 uppercase tracking-wider">Hobbies</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan={9} className="px-6 py-20 text-center text-slate-400 text-sm font-normal">Loading pipelines...</td>
                                </tr>
                            ) : filteredLeads.length > 0 ? (
                                filteredLeads.map((lead) => (
                                    <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 text-sm text-slate-700 font-normal">{lead.name}</td>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-normal underline decoration-slate-300 underline-offset-2">{lead.email}</td>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-normal">{lead.address}</td>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-normal">{lead.continent}</td>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-normal">{lead.country}</td>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-normal">{lead.state}</td>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-normal">{lead.city}</td>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-normal">{lead.zip}</td>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-normal">{lead.hobbies}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={9} className="px-6 py-20 text-center text-slate-400 text-sm font-normal">
                                        No leads found matching criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
