import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Divider } from '../components/Divider';
import { InlineTerminal } from '../components/TerminalLoader';
import { useState } from 'react';

export function Home() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipText, setTooltipText] = useState('Copy email');
  const [terminalComplete, setTerminalComplete] = useState(false);

  const handleTerminalComplete = () => {
    setTerminalComplete(true);
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    const email = 'Rohitquires@gmail.com';
    
    // Fallback method using textarea
    const textArea = document.createElement('textarea');
    textArea.value = email;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      const successful = document.execCommand('copy');
      if (successful) {
        setTooltipText('Copied!');
        setTimeout(() => {
          setTooltipText('Copy email');
          setShowTooltip(false);
        }, 2000);
      }
    } catch (err) {
      console.error('Failed to copy text: ', err);
    } finally {
      document.body.removeChild(textArea);
    }
  };

  return (
    <div className="bg-[var(--background)] min-h-screen w-full flex justify-center py-10">
      <div className="flex flex-col gap-10 items-center w-full max-w-[544px] px-4 m-0">
        {/* Header */}
        <div className="animate-in w-full">
          <Header />
        </div>

        {/* Terminal / Profile Picture */}
        <div className="w-full flex justify-center">
          <InlineTerminal onComplete={handleTerminalComplete} />
        </div>

        {/* Bio Content */}
        {terminalComplete && (
          <div className="font-normal min-w-full relative shrink-0 text-[var(--foreground)] text-lg text-justify flex flex-col gap-4 animate-in fade-in slide-in-from-bottom duration-1000" style={{ animationDelay: '300ms' }}>
            <p className="leading-[1.4] relative animate-in fade-in slide-in-from-left duration-700" style={{ animationDelay: '500ms' }}>
              <span>I'm an aspiring Data Analyst passionate about transforming complex, messy datasets into clear, actionable insights. I specialize in building </span>
              <span className="font-medium italic">interactive dashboards</span>
              <span> and </span>
              <span className="font-medium italic">data visualizations</span>
              <span> that don't just look good, but actually help teams make smarter, faster, data-driven decisions. My work focuses on uncovering patterns, trends, and performance gaps hidden inside large-scale data.</span>
            </p>
            <p className="leading-[1.4] animate-in fade-in slide-in-from-left duration-700" style={{ animationDelay: '700ms' }}>
              <span>Over time, I've worked on multiple practice and self-initiated analytical projects, where I explored real-world style datasets related to business growth, customer behavior, and operational efficiency. I enjoy working with tools like </span>
              <span className="font-medium italic">Python, SQL, Excel</span>
              <span>, and </span>
              <span className="font-medium italic">BI platforms</span>
              <span> to clean data, automate analysis, and present insights in a way that both technical and non-technical audiences can understand.</span>
            </p>
            <p className="leading-[1.4] animate-in fade-in slide-in-from-left duration-700" style={{ animationDelay: '900ms' }}>
            <span>I regularly </span>
            <a
              href="/writing"
              className="[text-underline-position:from-font] decoration-solid decoration-[var(--muted)] font-normal italic underline underline-offset-4 hover:decoration-[var(--foreground)] transition-colors"
            >
              write
            </a>
            <span> about data science, analytics methodologies, and the evolving connection between </span>
            <span className="font-medium italic">blockchain and data analytics</span>
            <span>. My articles document experiments, mini-case studies, and concepts I'm learning as I continue building in the data ecosystem.</span>
          </p>
            <p className="leading-[1.4] animate-in fade-in slide-in-from-left duration-700" style={{ animationDelay: '1100ms' }}>
              <span>When I'm not working with data, I love </span>
              <span className="font-medium italic">photography</span>
              <span> and </span>
              <span className="font-medium italic">traveling</span>
              <span>. Capturing moments through a lens and exploring new places has shaped how I look at patterns, stories, and human behavior.</span>
            </p>
            <p className="leading-[1.4] animate-in fade-in slide-in-from-left duration-700" style={{ animationDelay: '1300ms' }}>
              <span>I'm always open to conversations about data analytics roles, data science opportunities, blockchain technologies, and collaborations.</span>
            </p>
            
            <div className="flex flex-col items-center gap-4 mt-6 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '1500ms' }}>
              <div className="text-center">
                <span className="text-[var(--foreground)] text-lg">Stay connected with me by tapping on </span>
                <span
                  className="relative inline-block"
                  onMouseEnter={() => setShowTooltip(true)}
                  onMouseLeave={() => {
                    if (tooltipText === 'Copy email') {
                      setShowTooltip(false);
                    }
                  }}
                >
                  <button
                    onClick={handleCopyEmail}
                    className="[text-underline-position:from-font] decoration-solid decoration-[var(--muted)] font-medium italic underline underline-offset-4 hover:decoration-[var(--foreground)] transition-colors cursor-pointer bg-transparent border-none p-0 text-[var(--foreground)] text-lg"
                  >
                    Say hello
                  </button>
                  {showTooltip && (
                    <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 text-xs bg-[var(--foreground)] text-[var(--background)] rounded whitespace-nowrap">
                      {tooltipText}
                    </span>
                  )}
                </span>
              </div>
              
              <div className="flex flex-row items-center justify-center gap-4">
                <a
                  href="https://www.linkedin.com/in/rohit-boddupalli-078a6a2b8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:opacity-70 transition-opacity"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a
                  href="https://github.com/rohitquires"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:opacity-70 transition-opacity"
                  aria-label="GitHub"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/rohittboddupalli"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:opacity-70 transition-opacity"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@The_Family_Filter_Off"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:opacity-70 transition-opacity"
                  aria-label="YouTube"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>
        </div>
        )}

        {/* Divider */}
        {terminalComplete && (
          <div className="animate-in fade-in duration-700" style={{ animationDelay: '1500ms' }}>
            <Divider />
          </div>
        )}

        {/* Footer */}
        {terminalComplete && (
          <div className="animate-in fade-in duration-700 w-full" style={{ animationDelay: '1700ms' }}>
            <Footer />
          </div>
        )}
        </div>
      </div>
  );
}