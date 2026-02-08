export const PulseLoader = ({ className = "" }) => (
    <div className={`flex items-center justify-center gap-1.5 ${className}`}>
        <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce"></div>
    </div>
);

export const Spinner = ({ className = "" }) => (
    <div className={`relative ${className}`}>
        <div className="w-12 h-12 rounded-full border-4 border-slate-100"></div>
        <div className="absolute top-0 left-0 w-12 h-12 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
    </div>
);

export const PageLoader = () => (
    <div className="min-h-[400px] flex flex-col items-center justify-center gap-4 animate-in fade-in duration-500">
        <Spinner />
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs animate-pulse">Loading DSA Platform</p>
    </div>
);
