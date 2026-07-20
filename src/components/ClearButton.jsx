const ClearButton = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="
        group relative px-6 py-2.5 bg-slate-800 hover:bg-red-500/10
        text-slate-400 hover:text-red-400 font-medium rounded-xl
        border border-slate-700 hover:border-red-500/50
        shadow-md hover:shadow-[0_0_20px_-5px_rgba(239,68,68,0.3)]
        transition-all duration-300 ease-out
        hover:-translate-y-0.5 active:translate-y-0 active:scale-95
        overflow-hidden
      "
        >
            <span className="relative z-10 flex items-center gap-2">
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Clear
            </span>
        </button>
    );
};

export default ClearButton