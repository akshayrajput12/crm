import React, { useRef, useState, useMemo, useEffect } from "react";
import Papa from "papaparse";
import SmartSegmentation from "./SmartSegmentation";

// Define the shape of data this component expects/updates
interface AudienceData {
    audienceFileName: string | null;
    filters: {
        search: string;
        status: string;
        continent: string;
        country: string;
        state: string;
        city: string;
        zip: string;
    };
}

interface TargetAudienceStepProps {
    data: AudienceData;
    onUpdate: (updates: any) => void;
    onNext: () => void;
}

export default function TargetAudienceStep({ data, onUpdate, onNext }: TargetAudienceStepProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [parsedData, setParsedData] = useState<any[]>([]);
    const [headers, setHeaders] = useState<string[]>([]);
    const [isParsing, setIsParsing] = useState(false);

    // Sub-steps: 'upload' | 'filter'
    const [subStep, setSubStep] = useState<'upload' | 'filter'>('upload');
    // Tabs within 'filter' sub-step
    const [activeTab, setActiveTab] = useState<'smart-segmentation' | 'filter-leads'>('smart-segmentation');

    // Applied filters state. For this demo, we'll sync "applied" with "data.filters" when the user clicks Apply.
    // Or simpler: we just use data.filters as the source of truth.
    // But usually "Apply" means "commit to state". 
    // To support "Edit" flow where we come back and see correct state, we should initialize from props.

    // We'll use local state for the inputs, and commit to `onUpdate` when "Apply" is clicked or fields change if we want real-time.
    // Let's do real-time for inputs for simplicity in data flow, OR local state + commit.
    // Given the previous code had "Apply Filter", let's use local state for inputs and sync on Apply.
    const [localFilters, setLocalFilters] = useState(data.filters);

    useEffect(() => {
        setLocalFilters(data.filters);
        // If we have a filename but no parsed data (e.g. came back from next step), 
        // in a real app we'd need to re-fetch or re-parse. 
        // For this demo, if we lose parsedData, we might need to reset or show a "File Uploaded: [Name]" state.
        if (data.audienceFileName && parsedData.length === 0) {
            // If we had a mechanism to store the file object, we could re-parse.
            // For now, if they come back, we might just show the upload screen again or a "File Selected" state.
            // Let's assume for the "Edit" flow, if file name exists, we might want to skip to filter step? 
            // But we don't have the data. 
            // Let's just reset to upload if data is missing, but pre-fill filename?
            // Or better: Just stay on upload screen but show filename.
        }
    }, [data.filters, data.audienceFileName, parsedData.length]);


    const handleFile = (file: File) => {
        setIsParsing(true);
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                setParsedData(results.data);
                if (results.meta.fields) {
                    setHeaders(results.meta.fields);
                }
                setIsParsing(false);
                // Update parent
                onUpdate({
                    audienceFileName: file.name,
                    audienceCount: results.data.length
                });
            },
            error: (error) => {
                console.error("Error parsing CSV:", error);
                setIsParsing(false);
            }
        });
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            handleFile(file);
        }
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const file = e.dataTransfer.files?.[0];
        if (file) {
            handleFile(file);
        }
    };

    const handleReset = () => {
        setParsedData([]);
        setHeaders([]);
        setSubStep('upload');
        const emptyFilters = { search: "", status: "", continent: "", country: "", state: "", city: "", zip: "" };
        setLocalFilters(emptyFilters);
        setActiveTab('smart-segmentation');
        onUpdate({
            audienceFileName: null,
            audienceFilters: emptyFilters,
            audienceCount: 0
        });
    };

    const handleFilterChange = (field: string, value: string) => {
        setLocalFilters(prev => ({ ...prev, [field]: value }));
    };

    const applyFilters = () => {
        // Commit local filters to parent state
        onUpdate({ audienceFilters: localFilters });
    };

    const clearFilters = () => {
        const reset = { search: "", status: "", continent: "", country: "", state: "", city: "", zip: "" };
        setLocalFilters(reset);
        onUpdate({ audienceFilters: reset });
    };

    // Filter Logic (Client-side for demo)
    const filteredData = useMemo(() => {
        // Use localFilters for immediate feedback if desired, or data.filters if strictly applied.
        // The UI has "Apply", so we should ideally use data.filters (which is updated on Apply).
        // But for "search", users expect instant. 
        // Let's use localFilters for Search, but wait for Apply for others? 
        // For simplicity and "everything toggling", let's use `localFilters` for calculation 
        // BUT `data.filters` is what is saved.
        // Actually, let's just make it live. It feels snappier.
        // If we make it live, "Apply" button becomes redundant/confirmation.
        // Let's stick to "Apply" paradigm for consistency with the UI.

        // However, standard search bars are often instant. 
        // Let's use `localFilters` for the calculation so the user sees what they ARE configuring.
        const activeFilters = localFilters;

        return parsedData.filter(row => {
            const searchLower = activeFilters.search.toLowerCase();
            const matchesSearch = searchLower === "" || Object.values(row).some(val =>
                String(val).toLowerCase().includes(searchLower)
            );

            const matchesContinent = activeFilters.continent === "" ||
                (row['Continent'] && row['Continent'].includes(activeFilters.continent)) ||
                (row['continent'] && row['continent'].includes(activeFilters.continent));

            const matchesCountry = activeFilters.country === "" ||
                (row['Country'] && row['Country'].includes(activeFilters.country)) ||
                (row['country'] && row['country'].includes(activeFilters.country));

            const matchesState = activeFilters.state === "" ||
                Object.values(row).some(val => String(val).toLowerCase().includes(activeFilters.state.toLowerCase()));

            const matchesCity = activeFilters.city === "" ||
                Object.values(row).some(val => String(val).toLowerCase().includes(activeFilters.city.toLowerCase()));

            const matchesZip = activeFilters.zip === "" ||
                Object.values(row).some(val => String(val).includes(activeFilters.zip));

            return matchesSearch && matchesContinent && matchesCountry && matchesState && matchesCity && matchesZip;
        });
    }, [parsedData, localFilters]);


    // Ensure we go to filter step if data is loaded (e.g. if we persisted parsedData in future)
    // For now, handled by manual flow.

    // Step 1: Upload View
    if (subStep === 'upload' && parsedData.length > 0) {
        return (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="mb-8">
                    <h2 className="text-sm font-bold text-slate-800 mb-1">Target Audience</h2>
                    <p className="text-xs text-slate-500">Define your audience to ensure better targeting and results</p>
                </div>

                <div className="border-t border-slate-100 mt-6 pt-6">
                    <button
                        onClick={handleReset}
                        className="bg-slate-100 text-slate-700 font-semibold px-4 py-2 rounded-md text-xs flex items-center gap-2 mb-6 hover:bg-slate-200 transition-colors"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                        Upload CSV
                    </button>

                    <div className="border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
                        <div className="p-6 border-b border-slate-100 bg-white">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-bold text-slate-800">Showing</span>
                                <span className="text-sm text-slate-500">{parsedData.length.toLocaleString()} Total Leads</span>
                            </div>
                            <p className="text-xs text-slate-400">Leads uploaded successfully! You can now filter and target your audience.</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-50/50 border-b border-slate-100">
                                        {headers.map((header, index) => (
                                            <th key={index} className="px-6 py-4 text-xs font-semibold text-slate-700 whitespace-nowrap">{header}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {parsedData.slice(0, 5).map((row, rowIndex) => (
                                        <tr key={rowIndex} className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                                            {headers.map((header, colIndex) => (
                                                <td key={colIndex} className="px-6 py-4 text-xs text-slate-600 whitespace-nowrap">{row[header]}</td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-8">
                        <button onClick={handleReset} className="flex items-center gap-2 text-slate-600 hover:text-slate-800 text-xs font-semibold px-4 py-2">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg> Back
                        </button>
                        <button
                            onClick={() => setSubStep('filter')}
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

    // Step 2: Filter View
    if (subStep === 'filter') {
        return (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="mb-8">
                    <h2 className="text-sm font-bold text-slate-800 mb-1">Target Audience</h2>
                    <p className="text-xs text-slate-500">Define your audience to ensure better targeting and results</p>
                </div>

                <div className="bg-slate-100 p-1 rounded-lg w-fit mb-6 flex items-center">
                    <button
                        onClick={() => setActiveTab('smart-segmentation')}
                        className={`px-4 py-1.5 flex items-center gap-2 text-xs font-medium rounded transition-all ${activeTab === 'smart-segmentation' ? 'bg-white shadow-sm text-slate-800 font-bold' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                        Smart Segmentation
                    </button>
                    <button
                        onClick={() => setActiveTab('filter-leads')}
                        className={`px-4 py-1.5 flex items-center gap-2 text-xs font-medium rounded transition-all ${activeTab === 'filter-leads' ? 'bg-white shadow-sm text-slate-800 font-bold' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                        Filter Leads
                    </button>
                </div>

                {activeTab === 'smart-segmentation' ? (
                    <SmartSegmentation onNext={onNext} onBack={() => setSubStep('upload')} />
                ) : (
                    <>
                        {/* Filtered Table */}
                        <div className="border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm mb-6">
                            <div className="p-6 border-b border-slate-100 bg-white">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-sm font-bold text-slate-800">Showing</span>
                                    <span className="text-sm text-slate-500">{filteredData.length.toLocaleString()} Total Leads</span>
                                </div>
                                <p className="text-xs text-slate-400">Leads uploaded successfully! You can now filter and target your audience.</p>
                            </div>
                            <div className="overflow-x-auto max-h-[300px]">
                                <table className="w-full text-left border-collapse">
                                    <thead className="sticky top-0 bg-slate-50 shadow-sm z-10">
                                        <tr className="border-b border-slate-100">
                                            {headers.map((header, index) => (
                                                <th key={index} className="px-6 py-4 text-xs font-semibold text-slate-700 whitespace-nowrap bg-slate-50">{header}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredData.length > 0 ? filteredData.map((row, rowIndex) => (
                                            <tr key={rowIndex} className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                                                {headers.map((header, colIndex) => (
                                                    <td key={colIndex} className="px-6 py-4 text-xs text-slate-600 whitespace-nowrap">{row[header]}</td>
                                                ))}
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan={headers.length} className="px-6 py-8 text-center text-xs text-slate-400">
                                                    No leads match the selected filters.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Filter Controls */}
                        <div className="border border-slate-200 rounded-lg p-6 bg-white shadow-sm">
                            <div className="mb-6">
                                <h3 className="text-sm font-bold text-slate-800 mb-1">Filter & Target Audience</h3>
                                <p className="text-xs text-slate-500">Select and customize your target audience based on multiple criteria.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                                {/* Search */}
                                <div className="col-span-1">
                                    <input
                                        type="text"
                                        placeholder="Search leads by name or Email"
                                        value={localFilters.search}
                                        onChange={(e) => handleFilterChange('search', e.target.value)}
                                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 placeholder:text-slate-400 font-normal transition-all"
                                    />
                                </div>
                                {/* Lead Status */}
                                <div className="col-span-1">
                                    <input
                                        type="text"
                                        placeholder="Lead Status"
                                        value={localFilters.status}
                                        onChange={(e) => handleFilterChange('status', e.target.value)}
                                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 placeholder:text-slate-400 font-normal transition-all"
                                    />
                                </div>
                                {/* Continent */}
                                <div className="col-span-1 relative">
                                    <select
                                        value={localFilters.continent}
                                        onChange={(e) => handleFilterChange('continent', e.target.value)}
                                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-500 outline-none focus:border-blue-500 font-normal transition-all appearance-none cursor-pointer"
                                    >
                                        <option value="">Select Continent</option>
                                        <option value="Europe">Europe</option>
                                        <option value="Asia">Asia</option>
                                        <option value="North America">North America</option>
                                        <option value="South America">South America</option>
                                        <option value="Africa">Africa</option>
                                        <option value="Australia">Australia</option>
                                    </select>
                                    <span className="absolute right-3 top-3.5 text-slate-400 text-[10px]">▼</span>
                                </div>
                                {/* Country */}
                                <div className="col-span-1 relative">
                                    <select
                                        value={localFilters.country}
                                        onChange={(e) => handleFilterChange('country', e.target.value)}
                                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-500 outline-none focus:border-blue-500 font-normal transition-all appearance-none cursor-pointer"
                                    >
                                        <option value="">Country</option>
                                        <option value="Germany">Germany</option>
                                        <option value="USA">USA</option>
                                        <option value="India">India</option>
                                        <option value="UK">UK</option>
                                        <option value="Canada">Canada</option>
                                    </select>
                                    <span className="absolute right-3 top-3.5 text-slate-400 text-[10px]">▼</span>
                                </div>
                                {/* State */}
                                <div className="col-span-1">
                                    <input
                                        type="text"
                                        placeholder="Enter State"
                                        value={localFilters.state}
                                        onChange={(e) => handleFilterChange('state', e.target.value)}
                                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 placeholder:text-slate-400 font-normal transition-all"
                                    />
                                </div>
                                {/* City */}
                                <div className="col-span-1">
                                    <input
                                        type="text"
                                        placeholder="Enter City"
                                        value={localFilters.city}
                                        onChange={(e) => handleFilterChange('city', e.target.value)}
                                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 placeholder:text-slate-400 font-normal transition-all"
                                    />
                                </div>
                                {/* ZIP */}
                                <div className="col-span-1">
                                    <input
                                        type="text"
                                        placeholder="Enter ZIP Code"
                                        value={localFilters.zip}
                                        onChange={(e) => handleFilterChange('zip', e.target.value)}
                                        className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 placeholder:text-slate-400 font-normal transition-all"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-6 pt-4 border-t border-slate-100">
                                <div className="flex flex-wrap items-center gap-2 flex-1 w-full">
                                    {Object.entries(localFilters).map(([key, value]) => {
                                        if (!value) return null;
                                        let label = key.charAt(0).toUpperCase() + key.slice(1);
                                        return (
                                            <div key={key} className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-700 shadow-sm animate-in zoom-in-50 duration-200">
                                                <span className="text-slate-500">{label}:</span>
                                                <span>{value}</span>
                                                <button
                                                    onClick={() => handleFilterChange(key, "")}
                                                    className="ml-1 text-slate-400 hover:text-rose-500 transition-colors"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>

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
                                        onClick={() => { applyFilters(); onNext(); }}
                                        className="px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm min-w-[120px] justify-center"
                                    >
                                        Show Results
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-start">
                            <button onClick={() => setSubStep('upload')} className="flex items-center gap-2 text-slate-600 hover:text-slate-800 text-xs font-semibold px-4 py-2">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg> Back
                            </button>
                        </div>
                    </>
                )}
            </div>
        );
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h2 className="text-sm font-bold text-slate-800 mb-1">Target Audience</h2>
                <p className="text-xs text-slate-500">Define your audience to ensure better targeting and results</p>
            </div>

            <div className="border-t border-slate-100 mt-6 pt-6">
                <button
                    onClick={handleButtonClick}
                    className="bg-slate-100 text-slate-700 font-semibold px-4 py-2 rounded-md text-xs flex items-center gap-2 mb-6 hover:bg-slate-200 transition-colors"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                    Upload CSV
                </button>

                <div
                    className="border-2 border-dashed border-slate-300 rounded-xl p-10 flex flex-col items-center justify-center text-center min-h-[400px] bg-slate-50/30 hover:bg-slate-50/50 transition-colors cursor-pointer group"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    onClick={handleButtonClick}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".csv, .xlsx, .xls"
                        className="hidden"
                    />

                    <div className="mb-4 text-slate-400 group-hover:scale-105 transition-transform duration-300">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                    </div>

                    <p className="text-[10px] text-slate-400 mb-2">Drag and Drop or Upload "CSV or XLSX"</p>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            handleButtonClick();
                        }}
                        className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded text-xs font-semibold shadow-sm hover:bg-slate-50 transition-colors mt-2"
                    >
                        Choose file
                    </button>
                    {isParsing && <p className="text-xs text-blue-500 mt-4 animate-pulse">Parsing CSV...</p>}
                </div>
            </div>
        </div>
    );
}
