import React, { useState } from "react";

interface ScheduleStepProps {
    onNext: () => void;
    onBack: () => void;
    data: {
        scheduleType: 'now' | 'later';
        date: string;
        time: { hour: string; minute: string; period: string };
        throttling: string | null;
    };
    onUpdate: (updates: any) => void;
}

export default function ScheduleStep({ onNext, onBack, data, onUpdate }: ScheduleStepProps) {
    const [showCalendar, setShowCalendar] = useState(false);

    // Helper for calendar days (simplified for UI demo)
    const calendarDays = [
        ['', '', '', '', '', '', '1'],
        ['2', '3', '4', '5', '6', '7', '8'],
        ['9', '10', '11', '12', '13', '14', '15'],
        ['16', '17', '18', '19', '20', '21', '22'],
        ['23', '24', '25', '26', '27', '28', '29'],
        ['30', '1', '2', '3', '4', '5', '6']
    ];

    const currentFormattedDate = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) + " at " + new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

    const handleScheduleTypeChange = (type: 'now' | 'later') => {
        onUpdate({ scheduleType: type });
    };

    const handleDateSelect = (day: string) => {
        if (day) {
            onUpdate({ date: `Oct ${day.padStart(2, '0')}, 2025` });
            setShowCalendar(false);
        }
    };

    const handleTimeChange = (field: string, value: string) => {
        onUpdate({ scheduleTime: { ...data.time, [field]: value } });
    };

    const handleThrottlingChange = (value: string) => {
        onUpdate({ throttling: data.throttling === value ? null : value });
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
            <div className="mb-8">
                <h2 className="text-lg font-bold text-slate-800 mb-1">Schedule & Throttling</h2>
                <p className="text-sm text-slate-500">Please select the preferred date and time to send your campaign</p>
            </div>

            <div className="space-y-6">
                {/* Schedule Type Selection */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => handleScheduleTypeChange('now')}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-all ${data.scheduleType === 'now' ? 'bg-white border-slate-200 shadow-sm' : 'bg-transparent border-transparent hover:bg-slate-50'}`}
                    >
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${data.scheduleType === 'now' ? 'border-blue-600' : 'border-slate-300'}`}>
                            {data.scheduleType === 'now' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                        </div>
                        <span className="text-sm font-semibold text-slate-800">Schedule for Now</span>
                    </button>

                    <button
                        onClick={() => handleScheduleTypeChange('later')}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-all ${data.scheduleType === 'later' ? 'bg-white border-slate-200 shadow-sm' : 'bg-transparent border-transparent hover:bg-slate-50'}`}
                    >
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${data.scheduleType === 'later' ? 'border-blue-600' : 'border-slate-300'}`}>
                            {data.scheduleType === 'later' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                        </div>
                        <span className="text-sm font-semibold text-slate-800">Schedule for Later</span>
                    </button>
                </div>

                {/* Conditional Content based on Schedule Type */}
                {data.scheduleType === 'now' ? (
                    <div className="animate-in fade-in duration-300">
                        <div className="flex items-center gap-2 text-sm text-slate-800 font-medium mb-1">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                            Scheduled Send Time
                        </div>
                        <div className="text-xs text-slate-800 font-bold ml-6">
                            {currentFormattedDate}
                        </div>
                    </div>
                ) : (
                    /* Schedule for Later Date Picker */
                    <div className="border border-slate-200 rounded-lg p-6 bg-white animate-in slide-in-from-top-2 duration-300 max-w-lg">
                        <h3 className="text-sm font-bold text-slate-800 mb-4">Select Date & Time</h3>
                        <div className="flex items-center gap-4 relative">
                            {/* Date Input */}
                            <div className="relative">
                                <button
                                    onClick={() => setShowCalendar(!showCalendar)}
                                    className="flex items-center gap-3 border border-slate-200 rounded-md px-3 py-2 bg-white hover:border-blue-300 transition-colors w-[160px]"
                                >
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-500"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    <span className="text-xs text-slate-700 font-medium">{data.date || "Choose a Date"}</span>
                                </button>

                                {/* Calendar Popup */}
                                {showCalendar && (
                                    <div className="absolute top-full left-0 mt-2 bg-white border border-slate-200 rounded-lg shadow-xl z-20 p-4 w-[280px]">
                                        <div className="grid grid-cols-7 gap-1 text-center mb-2">
                                            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                                                <div key={d} className="text-[10px] text-slate-400 font-medium">{d}</div>
                                            ))}
                                        </div>
                                        <div className="grid grid-cols-7 gap-1">
                                            {calendarDays.map((week, i) => (
                                                <React.Fragment key={i}>
                                                    {week.map((day, j) => (
                                                        <button
                                                            key={`${i}-${j}`}
                                                            onClick={() => handleDateSelect(day)}
                                                            disabled={!day}
                                                            className={`h-8 w-8 flex items-center justify-center text-xs rounded-full transition-colors ${!day ? 'invisible' : (data.date.includes(`Oct ${day.padStart(2, '0')}`) || (day === '4' && data.date === "Oct 04, 2025")) ? 'bg-blue-100 text-blue-600 font-bold border border-blue-200' : 'text-slate-600 hover:bg-slate-100'}`}
                                                        >
                                                            {day}
                                                        </button>
                                                    ))}
                                                </React.Fragment>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Time Inputs */}
                            <div className="flex items-center gap-2">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-500"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                <div className="flex items-center border border-slate-200 rounded-md bg-white">
                                    <select value={data.time.hour} onChange={(e) => handleTimeChange('hour', e.target.value)} className="text-xs p-1.5 outline-none bg-transparent cursor-pointer">
                                        {Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0')).map(h => <option key={h} value={h}>{h}</option>)}
                                    </select>
                                </div>
                                <span className="text-slate-400">:</span>
                                <div className="flex items-center border border-slate-200 rounded-md bg-white">
                                    <select value={data.time.minute} onChange={(e) => handleTimeChange('minute', e.target.value)} className="text-xs p-1.5 outline-none bg-transparent cursor-pointer">
                                        {Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0')).map(m => <option key={m} value={m}>{m}</option>)}
                                    </select>
                                </div>
                                <div className="flex items-center border border-slate-200 rounded-md bg-white">
                                    <select value={data.time.period} onChange={(e) => handleTimeChange('period', e.target.value)} className="text-xs p-1.5 outline-none bg-transparent cursor-pointer">
                                        <option value="AM">AM</option>
                                        <option value="PM">PM</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Throttling Section */}
                <div className="border border-slate-200 rounded-lg p-6 bg-white shadow-sm mt-8">
                    <h3 className="text-sm font-bold text-slate-800 mb-4">Throttling</h3>
                    <div className="space-y-3">
                        {/* Option 1 */}
                        <div
                            onClick={() => handleThrottlingChange('500')}
                            className="flex items-center gap-3 cursor-pointer group"
                        >
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${data.throttling === '500' ? 'bg-blue-600 border-blue-600' : 'bg-white border-blue-400'}`}>
                                {data.throttling === '500' && (
                                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                )}
                            </div>
                            <span className="text-xs font-medium text-slate-700 group-hover:text-slate-900">Send 500 emails/minute to avoid rate limits</span>
                        </div>

                        {/* Option 2 */}
                        <div
                            onClick={() => handleThrottlingChange('1000')}
                            className="flex items-center gap-3 cursor-pointer group"
                        >
                            <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${data.throttling === '1000' ? 'bg-blue-600 border-blue-600' : 'bg-white border-blue-400'}`}>
                                {data.throttling === '1000' && (
                                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-white">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                )}
                            </div>
                            <span className="text-xs font-medium text-slate-700 group-hover:text-slate-900">Send 1000 emails/minute to avoid rate limits</span>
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
