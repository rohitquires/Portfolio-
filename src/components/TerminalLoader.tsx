import { useEffect, useState } from 'react';

interface InlineTerminalProps {
  onComplete: () => void;
}

interface TerminalLine {
  text: string;
  type: string;
}

export function InlineTerminal({ onComplete }: InlineTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showProfile, setShowProfile] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showCheckmark, setShowCheckmark] = useState(false);
  const [namePhase, setNamePhase] = useState<'typing-rokit' | 'pausing' | 'backspacing-rokit' | 'typing-rohit' | 'name-done'>('typing-rokit');
  const [nameText, setNameText] = useState('');
  const [typoPhase, setTypoPhase] = useState<'typing-wrong' | 'backspacing' | 'typing-correct' | 'done'>('typing-wrong');
  const [typoText, setTypoText] = useState('');

  const rokitText = '> ROKIT 🚀';
  const rohitText = '> Rohit';
  const wrongText = '> am a data insect';
  const correctText = '> am a data professional ✓';
  
  const commands = [
    { text: 'rohit@portfolio:~$ whoami', type: 'command', delay: 15 },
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
        }, 80);
        return () => clearTimeout(timer);
      }
    }
    
    // Handle name typing animation (ROKIT -> Rohit)
    if (currentLineIndex === commands.length && namePhase !== 'name-done') {
      if (namePhase === 'typing-rokit') {
        if (nameText.length < rokitText.length) {
          const timer = setTimeout(() => {
            setNameText(rokitText.substring(0, nameText.length + 1));
          }, 35);
          return () => clearTimeout(timer);
        } else {
          const timer = setTimeout(() => {
            setNamePhase('pausing');
          }, 600);
          return () => clearTimeout(timer);
        }
      }
      
      if (namePhase === 'pausing') {
        const timer = setTimeout(() => {
          setNamePhase('backspacing-rokit');
        }, 50);
        return () => clearTimeout(timer);
      }
      
      if (namePhase === 'backspacing-rokit') {
        if (nameText.length > 2) {
          const timer = setTimeout(() => {
            setNameText(nameText.substring(0, nameText.length - 1));
          }, 30);
          return () => clearTimeout(timer);
        } else {
          const timer = setTimeout(() => {
            setNamePhase('typing-rohit');
            setNameText('');
          }, 50);
          return () => clearTimeout(timer);
        }
      }
      
      if (namePhase === 'typing-rohit') {
        if (nameText.length < rohitText.length) {
          const timer = setTimeout(() => {
            setNameText(rohitText.substring(0, nameText.length + 1));
          }, 35);
          return () => clearTimeout(timer);
        } else {
          const timer = setTimeout(() => {
            setLines(prev => [...prev, { text: rohitText, type: 'name' }]);
            setNamePhase('name-done');
          }, 100);
          return () => clearTimeout(timer);
        }
      }
    }
    
    // Handle typo animation
    if (currentLineIndex === commands.length && namePhase === 'name-done') {
      if (typoPhase === 'typing-wrong') {
        if (typoText.length < wrongText.length) {
          const timer = setTimeout(() => {
            setTypoText(wrongText.substring(0, typoText.length + 1));
          }, 30);
          return () => clearTimeout(timer);
        } else {
          const timer = setTimeout(() => {
            setTypoPhase('backspacing');
          }, 400);
          return () => clearTimeout(timer);
        }
      }
      
      if (typoPhase === 'backspacing') {
        if (typoText.length > 2) {
          const timer = setTimeout(() => {
            setTypoText(typoText.substring(0, typoText.length - 1));
          }, 25);
          return () => clearTimeout(timer);
        } else {
          const timer = setTimeout(() => {
            setTypoPhase('typing-correct');
            setTypoText('');
          }, 150);
          return () => clearTimeout(timer);
        }
      }
      
      if (typoPhase === 'typing-correct') {
        if (typoText.length < correctText.length) {
          const timer = setTimeout(() => {
            setTypoText(correctText.substring(0, typoText.length + 1));
          }, 30);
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
                  }, 200);
                }, 100);
              }, 150);
            }, 80);
          }, 300);
          return () => clearTimeout(timer);
        }
      }
    }
  }, [currentLineIndex, currentChar, namePhase, nameText, typoPhase, typoText]);

  const getLineColor = (type: string) => {
    if (type === 'command') return 'text-cyan-400';
    if (type === 'success') return 'text-green-400';
    if (type === 'name') return 'text-purple-400';
    return 'text-green-300';
  };

  const getTypoColor = () => {
    if (typoPhase === 'typing-wrong' || typoPhase === 'backspacing') {
      return 'text-red-400';
    }
    return 'text-green-400';
  };
  
  const getNameColor = () => {
    if (namePhase === 'typing-rokit' || namePhase === 'pausing' || namePhase === 'backspacing-rokit') {
      return 'text-yellow-400 font-bold';
    }
    return 'text-purple-400';
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden shadow-2xl md:aspect-square max-h-[75vh] md:max-h-none flex flex-col">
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
        <div className="p-3 sm:p-4 font-mono text-xs sm:text-sm overflow-y-auto flex-1">
          {/* Loading Commands */}
          <div className="mb-2 sm:mb-4 space-y-0.5 sm:space-y-1">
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
            {currentLineIndex === commands.length && namePhase !== 'name-done' && (
              <div className={getNameColor()}>
                {nameText}
                <span className="w-2 h-4 bg-green-400 inline-block animate-pulse ml-0.5"></span>
              </div>
            )}
            {currentLineIndex === commands.length && namePhase === 'name-done' && typoPhase !== 'done' && (
              <div className={getTypoColor()}>
                {typoText}
                <span className="w-2 h-4 bg-green-400 inline-block animate-pulse ml-0.5"></span>
              </div>
            )}
          </div>

          {/* Profile Content Inside Terminal */}
          {showProfile && (
            <div className="border-t border-gray-700 pt-1.5 sm:pt-2 mt-1.5 sm:mt-2">
              <div className="flex flex-col items-center gap-1.5 sm:gap-2 py-1.5 sm:py-2">
                {/* Profile Picture with Checkmark */}
                <div className="relative animate-in zoom-in duration-500">
                  <img 
                    src="/assets/rohit.png" 
                    alt="Rohit Boddupalli" 
                    className="w-10 h-10 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-green-500 shadow-lg"
                  />
                  {showCheckmark && (
                    <div className="absolute -bottom-0.5 -right-0.5 bg-green-500 rounded-full p-0.5 z-20 animate-in zoom-in duration-300">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
                
                {/* Professional Details */}
                {showDetails && (
                  <div className="text-center space-y-1 sm:space-y-1.5 w-full animate-in fade-in slide-in-from-bottom duration-700">
                    <div className="space-y-0.5">
                      <h1 className="text-sm sm:text-base font-bold text-green-400 font-mono">rohit_boddupalli_</h1>
                      <p className="text-[10px] sm:text-xs text-cyan-400">Turning messy data into beautiful insights</p>
                    </div>
                    
                    <div className="bg-gray-800 rounded p-1.5 sm:p-2 text-left space-y-0.5 border border-gray-700">
                      <p className="text-[8px] sm:text-[10px] text-gray-300">
                        <span className="text-green-400">$</span> cat ./about.txt
                      </p>
                      <p className="text-[8px] sm:text-[10px] text-gray-400 leading-snug sm:leading-relaxed">
                        Hey there! 👋 I'm Rohit, an aspiring data analyst who speaks fluent SQL, Python, and Excel (yes, even VLOOKUP). 
                        Currently crunching numbers and making charts prettier than they deserve to be.
                      </p>
                    </div>

                    <div className="flex flex-col gap-0.5 text-[9px] sm:text-[10px] text-gray-400">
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
