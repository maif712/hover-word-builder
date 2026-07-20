const DisplayArea = ({ text, isHighlighting, isPopping }) => {
    const characters = text.split('');

    return (
        <div
            className={`
        relative rounded-2xl p-6 transition-all duration-500 ease-out
        flex flex-wrap items-center justify-center min-h-30 gap-1
        border backdrop-blur-md
        ${isHighlighting
                    ? 'bg-emerald-500/10 border-emerald-500/40 shadow-[0_0_50px_-12px_rgba(16,185,129,0.4)]'
                    : 'bg-slate-950/50 border-slate-800 shadow-inner'}
      `}
        >
            {/* Subtle grid pattern overlay */}
            <div
                className="absolute inset-0 rounded-2xl opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '16px 16px' }}
            />

            <div className="relative z-10 flex flex-wrap items-center justify-center gap-1">
                {characters.length > 0 ? (
                    characters.map((char, index) => {
                        const isLast = index === characters.length - 1;
                        return (
                            <span
                                key={index}
                                className={`
                  inline-flex items-center justify-center w-10 h-12 
                  text-4xl font-bold tracking-wider 
                  transition-all duration-300
                  ${isLast && isPopping
                                        ? 'animate-pop text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.8)]'
                                        : 'text-slate-200'}
                `}
                            >
                                {char}
                            </span>
                        );
                    })
                ) : (
                    <span className="text-slate-600 italic text-lg font-light tracking-wide animate-pulse">
                        Hover to build your word...
                    </span>
                )}

                {/* Blinking terminal cursor */}
                <span className="inline-block w-0.5 h-10 bg-emerald-500/70 animate-blink ml-1 rounded-full"></span>
            </div>
        </div>
    );
};


export default DisplayArea