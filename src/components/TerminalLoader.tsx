import { useEffect, useState } from 'react';

interface InlineTerminalProps {
  onComplete: () => void;
}

export function InlineTerminal({ onComplete }: InlineTerminalProps) {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showProfile, setShowProfile] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showCheckmark, setShowCheckmark] = useState(false);
  const [typoPhase, setTypoPhase] = useState<'typing-wrong' | 'backspacing' | 'typing-correct' | 'done'>('typing-wrong');
  const [typoText, setTypoText] = useState('');

  const wrongText = '> am a data insect';
  const correctText = '> am a data professional ✓';
  
  const commands = [
    { text: 'rohit@portfolio:~$ whoami', type: 'command', delay: 25 },
  ];

  useEffect(() => {
    // Handle regular commands first
    if (currentLineIndex < commands.length) {
      const command = commands[currentLineIndex];
      const fullText = command.text;

      if (currentChar < fullText.length) {
        const timer = setTimeout(() => {
          setCurrentChar(prev => prev + 1);
        }, command.delay);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => {
          setLines(prev => [...prev, { text: fullText, type: command.type }]);
          setCurrentChar(0);
          setCurrentLineIndex(prev => prev + 1);
        }, 150);
        return () => clearTimeout(timer);
      }
    }
    
    // Handle typo animation
    if (currentLineIndex === commands.length) {
      if (typoPhase === 'typing-wrong') {
        if (typoText.length < wrongText.length) {
          const timer = setTimeout(() => {
            setTypoText(wrongText.substring(0, typoText.length + 1));
          }, 50);
          return () => clearTimeout(timer);
        } else {
          const timer = setTimeout(() => {
            setTypoPhase('backspacing');
          }, 800);
          return () => clearTimeout(timer);
        }
      }
      
      if (typoPhase === 'backspacing') {
        if (typoText.length > 2) {
          const timer = setTimeout(() => {
            setTypoText(typoText.substring(0, typoText.length - 1));
          }, 40);
          return () => clearTimeout(timer);
        } else {
          const timer = setTimeout(() => {
            setTypoPhase('typing-correct');
            setTypoText('');
          }, 300);
          return () => clearTimeout(timer);
        }
      }
      
      if (typoPhase === 'typing-correct') {
        if (typoText.length < correctText.length) {
          const timer = setTimeout(() => {
            setTypoText(correctText.substring(0, typoText.length + 1));
          }, 50);
          return () => clearTimeout(timer);
        } else {
          const timer = setTimeout(() => {
            setLines(prev => [...prev, { text: correctText, type: 'success' }]);
            setTypoPhase('done');
            setTimeout(() => {
              setShowProfile(true);
              setTimeout(() => {
                setShowCheckmark(true);
                setTimeout(() => {
                  setShowDetails(true);
                  setTimeout(() => {
                    onComplete();
                  }, 400);
                }, 200);
              }, 300);
            }, 150);
          }, 300);
          return () => clearTimeout(timer);
        }
      }
    }
  }, [currentLineIndex, currentChar, typoPhase, typoText]);

  const getLineColor = (type: string) => {
    if (type === 'command') return 'text-cyan-400';
    if (type === 'success') return 'text-green-400';
    return 'text-green-300';
  };

  const getTypoColor = () => {
    if (typoPhase === 'typing-wrong' || typoPhase === 'backspacing') {
      return 'text-red-400';
    }
    return 'text-green-400';
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden shadow-2xl aspect-square">
        {/* Terminal Header */}
        <div className="bg-gray-800 px-2 py-1.5 flex items-center gap-2 border-b border-gray-700">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
          </div>
          <span className="text-gray-400 text-xs font-mono ml-1">
            rohit@portfolio:~/identity
          </span>
        </div>

        {/* Terminal Body */}
        <div className="p-4 font-mono text-sm">
          {/* Loading Commands */}
          <div className="mb-4 space-y-1">
            {lines.map((line, idx) => (
              <div key={idx} className={`${getLineColor(line.type)}`}>
                {line.text}
              </div>
            ))}
            {currentLineIndex < commands.length && (
              <div className={getLineColor(commands[currentLineIndex].type)}>
                {commands[currentLineIndex].text.substring(0, currentChar)}
                <span className="w-2 h-4 bg-green-400 inline-block animate-pulse ml-0.5"></span>
              </div>
            )}
            {currentLineIndex === commands.length && typoPhase !== 'done' && (
              <div className={getTypoColor()}>
                {typoText}
                <span className="w-2 h-4 bg-green-400 inline-block animate-pulse ml-0.5"></span>
              </div>
            )}
          </div>

          {/* Profile Content Inside Terminal */}
          {showProfile && (
            <div className="border-t border-gray-700 pt-2 mt-2">
              <div className="flex flex-col items-center gap-2 py-2">
                {/* Profile Picture with Checkmark */}
                <div className="relative animate-in zoom-in duration-500">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border-2 border-green-500 opacity-30 animate-spin-slow" style={{animationDuration: '20s'}}></div>
                  </div>
                  <div className="relative">
                    <img 
                      src="/assets/rohit.png" 
                      alt="Rohit Boddupalli" 
                      className="w-16 h-16 rounded-full object-cover border-2 border-green-500 shadow-lg relative z-10"
                    />
                    {showCheckmark && (
                      <div className="absolute -bottom-0.5 -right-0.5 bg-green-500 rounded-full p-0.5 z-20 animate-in zoom-in duration-300">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Professional Details */}
                {showDetails && (
                  <div className="text-center space-y-1.5 w-full animate-in fade-in slide-in-from-bottom duration-700">
                    <div className="space-y-0.5">
                      <h1 className="text-base font-bold text-green-400 font-mono">rohit_boddupalli_</h1>
                      <p className="text-xs text-cyan-400">Turning messy data into beautiful insights</p>
                    </div>
                    
                    <div className="bg-gray-800 rounded p-2 text-left space-y-0.5 border border-gray-700">
                      <p className="text-[10px] text-gray-300">
                        <span className="text-green-400">$</span> cat ./about.txt
                      </p>
                      <p className="text-[10px] text-gray-400 leading-relaxed">
                        Hey there! 👋 I'm Rohit, an aspiring data analyst who speaks fluent SQL, Python, and Excel (yes, even VLOOKUP). 
                        Currently crunching numbers and making charts prettier than they deserve to be.
                      </p>
                    </div>

                    <div className="flex flex-col gap-0.5 text-[10px] text-gray-400">
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-green-400">📍</span>
                        <span>Hyderabad, India</span>
                      </div>
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-green-400">📧</span>
                        <a 
                          href="mailto:Rohitquires@gmail.com"
                          className="hover:text-green-400 transition-colors"
                        >
                          Rohitquires@gmail.com
                        </a>
                      </div>
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-green-400">💼</span>
                        <span>Aspiring Data Analyst</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
