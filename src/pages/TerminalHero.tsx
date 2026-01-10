import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InlineTerminal } from '../components/TerminalLoader';

export function TerminalHero() {
  const navigate = useNavigate();
  const [terminalComplete, setTerminalComplete] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [lastTap, setLastTap] = useState(0);

  const handleTerminalComplete = () => {
    setTerminalComplete(true);
  };

  const handleEnter = () => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setTimeout(() => {
      navigate('/home');
    }, 600);
  };

  // Handle Enter key
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && terminalComplete) {
        handleEnter();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [terminalComplete, isTransitioning]);

  // Handle double tap/click
  const handleInteraction = () => {
    if (!terminalComplete) return;
    
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;
    
    if (tapLength < 500 && tapLength > 0) {
      handleEnter();
    }
    
    setLastTap(currentTime);
  };

  return (
    <div 
      className={`min-h-screen w-full bg-black flex flex-col items-center justify-center px-3 sm:px-4 py-3 sm:py-8 transition-opacity duration-600 ${
        isTransitioning ? 'opacity-0' : 'opacity-100'
      }`}
      onClick={handleInteraction}
      onDoubleClick={handleEnter}
    >
      <div className="w-full max-w-[544px] flex flex-col items-center gap-3 sm:gap-8">
        {/* Existing Terminal Component */}
        <InlineTerminal onComplete={handleTerminalComplete} />

        {/* Prompt Text */}
        {terminalComplete && (
          <div className="text-center animate-in fade-in duration-700 pb-2">
            <p className="text-gray-400 text-sm sm:text-lg font-mono animate-blink-fast">
              Press <span className="text-green-400 font-bold">ENTER</span> or <span className="text-green-400 font-bold">DOUBLE TAP</span> to continue
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes blink-fast {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0.4; }
        }

        .animate-blink-fast {
          animation: blink-fast 0.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
