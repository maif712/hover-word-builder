import LetterKey from "./components/LetterKey"
import DisplayArea from './components/DisplayArea';
import ClearButton from './components/ClearButton';
import useWordBuilder from "./hooks/useWordBuilder";
const App = () => {
  const DELAY = 500;
  const letters = Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i));

  // Extract all logic into the custom hook
  const {
    text,
    isPopping,
    isHighlighting,
    hoveredLetter,
    handleHover,
    handleLeave,
    addLetter,
    clear
  } = useWordBuilder(DELAY);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Card */}
      <div className="relative max-w-2xl w-full bg-slate-900/60 backdrop-blur-2xl rounded-3xl shadow-2xl border border-slate-800 p-8 transition-all duration-500">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-indigo-400 via-purple-400 to-emerald-400 tracking-tight mb-2 animate-gradient">
            Word Builder
          </h1>
          <p className="text-slate-400 text-sm font-light">
            Hover to charge, or tap to add instantly
          </p>
        </div>

        {/* Letter Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3 mb-8">
          {letters.map((letter) => (
            <LetterKey
              key={letter}
              letter={letter}
              isHovered={hoveredLetter === letter}
              onHover={handleHover}
              onLeave={handleLeave}
              onClick={addLetter}
              delay={DELAY}
            />
          ))}
        </div>

        {/* Display Area */}
        <DisplayArea
          text={text}
          isHighlighting={isHighlighting}
          isPopping={isPopping}
        />

        {/* Clear Button */}
        <div className="flex justify-end mt-6">
          <ClearButton onClick={clear} />
        </div>
      </div>
    </div>
  );
};

export default App;