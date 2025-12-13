import React, { useRef, useState, useEffect } from "react";

interface GenerateEmailStepProps {
    onNext: () => void;
    onBack: () => void;
    data: {
        emailSubject: string;
        emailBody: string;
        emailImage: string | null;
        campaignName: string;
    };
    onUpdate: (updates: any) => void;
}

export default function GenerateEmailStep({ onNext, onBack, data, onUpdate }: GenerateEmailStepProps) {
    const [uploadedImage, setUploadedImage] = useState<string | null>(data.emailImage);
    const editorRef = useRef<HTMLDivElement>(null);
    const [activeTab, setActiveTab] = useState<'create' | 'preview'>('create');

    // Sync local image state with prop if it changes (e.g. reset)
    useEffect(() => {
        setUploadedImage(data.emailImage);
    }, [data.emailImage]);

    // Initialize editor content once
    useEffect(() => {
        if (editorRef.current && editorRef.current.innerHTML !== data.emailBody) {
            // Only set if significantly different to avoid cursor issues, 
            // but since we mount/unmount this component in the stepper, 
            // setting it on mount is key.
            if (editorRef.current.innerText.trim() === "") {
                editorRef.current.innerHTML = data.emailBody;
            }
        }
    }, []); // Run once on mount

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                setUploadedImage(result);
                onUpdate({ emailImage: result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubjectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onUpdate({ emailSubject: e.target.value });
    };

    // Rich Text Toolbar Handlers
    const executeCommand = (command: string, value: string | undefined = undefined) => {
        document.execCommand(command, false, value);
        syncContent();
        editorRef.current?.focus();
    };

    const syncContent = () => {
        if (editorRef.current) {
            onUpdate({ emailBody: editorRef.current.innerHTML });
        }
    };

    const handleToolbarClick = (action: string) => {
        switch (action) {
            case 'bold':
                executeCommand('bold');
                break;
            case 'italic':
                executeCommand('italic');
                break;
            case 'list':
                executeCommand('insertUnorderedList');
                break;
            case 'center':
                executeCommand('justifyCenter');
                break;
            case 'link':
                const url = prompt("Enter the link URL:");
                if (url) executeCommand('createLink', url);
                break;
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
            <div className="mb-8">
                <h2 className="text-lg font-bold text-slate-800 mb-1">Generate Email</h2>
                <p className="text-sm text-slate-500">Create and customize your email campaign content</p>
            </div>

            {/* Campaign Name Display */}
            <div className="mb-6">
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Campaign Name</label>
                <div className="text-sm font-medium text-slate-800 bg-slate-50 px-4 py-2.5 rounded-md border border-slate-200">
                    {data.campaignName || "Untitled Campaign"}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[600px]">
                {/* Left Column: Editor */}
                <div className="lg:col-span-2 flex flex-col h-full border border-slate-200 rounded-lg bg-white shadow-sm overflow-hidden">
                    {/* Tabs */}
                    <div className="flex border-b border-slate-200 bg-slate-50">
                        <button
                            onClick={() => setActiveTab('create')}
                            className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === 'create' ? 'border-blue-600 text-blue-600 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                        >
                            Create
                        </button>
                        <button
                            onClick={() => setActiveTab('preview')}
                            className={`px-6 py-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === 'preview' ? 'border-blue-600 text-blue-600 bg-white' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                        >
                            Preview
                        </button>
                    </div>

                    <div className="p-6 flex-1 overflow-y-auto">
                        {activeTab === 'create' ? (
                            <div className="space-y-6 h-full flex flex-col">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Subject</label>
                                    <input
                                        type="text"
                                        placeholder="Enter email subject line"
                                        value={data.emailSubject}
                                        onChange={handleSubjectChange}
                                        className="w-full h-11 px-4 bg-white border border-slate-300 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 transition-all"
                                    />
                                </div>

                                <div className="flex-1 flex flex-col">
                                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Body</label>
                                    <div className="flex-1 flex flex-col border border-slate-300 rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-blue-200 focus-within:border-blue-500 transition-all">
                                        {/* Toolbar */}
                                        <div className="bg-slate-50 border-b border-slate-200 p-2 flex items-center gap-1">
                                            {/* Bold */}
                                            <button onClick={() => handleToolbarClick('bold')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600 transition-colors" title="Bold">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"></path><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"></path></svg>
                                            </button>
                                            {/* Italic */}
                                            <button onClick={() => handleToolbarClick('italic')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600 transition-colors" title="Italic">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="19" y1="4" x2="10" y2="4"></line><line x1="14" y1="20" x2="5" y2="20"></line><line x1="15" y1="4" x2="9" y2="20"></line></svg>
                                            </button>
                                            <div className="w-px h-4 bg-slate-300 mx-1"></div>
                                            {/* List */}
                                            <button onClick={() => handleToolbarClick('list')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600 transition-colors" title="Bullet List">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                                            </button>
                                            {/* Center */}
                                            <button onClick={() => handleToolbarClick('center')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600 transition-colors" title="Center Align">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="10" x2="6" y2="10"></line><line x1="21" y1="6" x2="3" y2="6"></line><line x1="21" y1="14" x2="3" y2="14"></line><line x1="18" y1="18" x2="6" y2="18"></line></svg>
                                            </button>
                                            <div className="w-px h-4 bg-slate-300 mx-1"></div>
                                            {/* Link */}
                                            <button onClick={() => handleToolbarClick('link')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600 transition-colors" title="Insert Link">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                                            </button>
                                        </div>
                                        {/* Editable Area */}
                                        <div
                                            ref={editorRef}
                                            contentEditable
                                            onInput={syncContent}
                                            className="flex-1 p-4 bg-white outline-none overflow-y-auto prose prose-sm max-w-none text-slate-700"
                                            style={{ minHeight: '200px' }}
                                        >
                                            {/* Content injected via useEffect */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="animate-in fade-in duration-300 h-full flex flex-col bg-white">
                                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
                                    {data.emailSubject || "No Subject"}
                                </h3>

                                {uploadedImage && (
                                    <div className="w-full h-48 rounded-lg overflow-hidden mb-6 bg-slate-100 border border-slate-100">
                                        {/* Using img tag directly for user uploaded content */}
                                        <img src={uploadedImage} alt="Email Banner" className="w-full h-full object-cover" />
                                    </div>
                                )}

                                <div
                                    className="prose prose-sm max-w-none text-slate-700"
                                    dangerouslySetInnerHTML={{ __html: data.emailBody }}
                                ></div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Upload */}
                <div className="lg:col-span-1 h-fit">
                    <div className="border border-slate-200 rounded-lg bg-white p-6 shadow-sm">
                        <label className="block text-xs font-semibold text-slate-700 mb-3">Upload Banner Image</label>

                        <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 transition-colors relative">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            {uploadedImage ? (
                                <div className="relative w-full h-32 rounded bg-slate-100 overflow-hidden">
                                    <img src={uploadedImage} alt="Uploaded" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                        <span className="text-white text-xs font-semibold">Change</span>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                    </div>
                                    <span className="text-xs font-medium text-slate-600 mb-1">Click to upload</span>
                                    <span className="text-[10px] text-slate-400">SVG, PNG, JPG or GIF (max. 2MB)</span>
                                </>
                            )}
                        </div>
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
