import { memo } from "react";

const LetterKey = memo(({ letter, isHovered, onHover, onLeave, onClick, delay }) => {
    return (
        <div
            onMouseEnter={() => onHover(letter)}
            onMouseLeave={onLeave}
            onClick={() => onClick(letter)}
            className="
        relative aspect-square flex items-center justify-center
        bg-slate-800 text-slate-200 text-xl font-bold uppercase
        rounded-xl border border-slate-700
        shadow-[0_4px_0_0_rgba(0,0,0,0.3)]
        cursor-pointer select-none
        transition-all duration-200 ease-out
        hover:-translate-y-1 hover:bg-slate-700 hover:border-indigo-500/50 
        hover:shadow-[0_6px_0_0_rgba(0,0,0,0.3),0_0_15px_rgba(99,102,241,0.3)]
        active:translate-y-1 active:shadow-none
        overflow-hidden
      "
        >
            {/* Charging fill effect */}
            <div
                className={`
          absolute bottom-0 left-0 w-full bg-indigo-500/30 
          transition-all
          ${isHovered ? 'h-full duration-500 linear' : 'h-0 duration-200 ease-out'}
        `}
            />
            <span className="relative z-10 drop-shadow-md">{letter}</span>
        </div>
    );
});

export default LetterKey