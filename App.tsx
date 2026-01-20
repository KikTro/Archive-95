
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, ImageTask, PopUp, GameStats } from './types';
import { Window } from './components/Window';
import { Taskbar } from './components/Taskbar';
import { BSOD } from './components/BSOD';
import { MyComputerIcon, FolderIcon, MODERATION_SUBJECTS } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.BOOT);
  const [stats, setStats] = useState<GameStats>({ score: 0, ramUsage: 0, sortedCount: 0 });
  const [currentTask, setCurrentTask] = useState<ImageTask | null>(null);
  const [popups, setPopups] = useState<PopUp[]>([]);
  const [isGlitching, setIsGlitching] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);

  // Sound Engine (Placeholders for actual horror sounds)
  const playSound = (freq: number, type: OscillatorType = 'sine', duration: number = 0.1) => {
    if (!audioContextRef.current) audioContextRef.current = new AudioContext();
    const ctx = audioContextRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  const generateTask = useCallback(() => {
    const isCursed = Math.random() > 0.6;
    const id = Math.random().toString(36).substr(2, 9);
    const subject = MODERATION_SUBJECTS[Math.floor(Math.random() * MODERATION_SUBJECTS.length)];
    
    const filters = ['grayscale(1)', 'sepia(0.8)', 'hue-rotate(180deg)', 'invert(1)', 'contrast(200%)'];
    const filter = isCursed ? filters[Math.floor(Math.random() * filters.length)] : 'none';

    return {
      id,
      url: `https://picsum.photos/seed/${id}/400/300`,
      isCursed,
      filter,
      metadata: {
        subject,
        timestamp: new Date().toISOString(),
        dangerLevel: isCursed ? Math.floor(Math.random() * 100) : 0
      }
    };
  }, []);

  const spawnPopup = useCallback(() => {
    const id = Math.random().toString(36).substr(2, 9);
    const types: ('error' | 'ad' | 'warning')[] = ['error', 'ad', 'warning'];
    const type = types[Math.floor(Math.random() * types.length)];
    const messages = [
      "SYSTEM_ERROR: MEMORY_LEAK_DETECTED",
      "WinZip trial expired. Buy now?",
      "WARNING: Unidentified user nearby.",
      "BONZI BUDDY says: HELLO FRIEND!",
      "ALERT: Content violation in sector 7.",
      "The walls have eyes. Update now?"
    ];

    const newPopup: PopUp = {
      id,
      title: type.toUpperCase(),
      message: messages[Math.floor(Math.random() * messages.length)],
      x: Math.random() * (window.innerWidth - 300),
      y: Math.random() * (window.innerHeight - 300),
      type
    };

    setPopups(prev => [...prev, newPopup]);
    playSound(440, 'square', 0.2);
  }, []);

  // Game Loop
  useEffect(() => {
    if (gameState !== GameState.PLAYING) return;

    const popupInterval = setInterval(() => {
      if (Math.random() > 0.7) spawnPopup();
    }, 5000);

    const ramLeak = setInterval(() => {
      setStats(prev => ({ ...prev, ramUsage: Math.min(100, prev.ramUsage + 0.5) }));
    }, 2000);

    return () => {
      clearInterval(popupInterval);
      clearInterval(ramLeak);
    };
  }, [gameState, spawnPopup]);

  // Check Game Over
  useEffect(() => {
    if (stats.ramUsage >= 100) {
      setGameState(GameState.GAMEOVER);
      playSound(100, 'sawtooth', 0.5);
    }
  }, [stats.ramUsage]);

  const handleBoot = () => {
    setGameState(GameState.DESKTOP);
    playSound(880, 'sine', 0.1);
    setTimeout(() => playSound(1100, 'sine', 0.1), 100);
  };

  const startModeration = () => {
    setGameState(GameState.PLAYING);
    setCurrentTask(generateTask());
    setStats({ score: 0, ramUsage: 0, sortedCount: 0 });
    setPopups([]);
  };

  const handleDecision = (decision: 'archive' | 'purge') => {
    if (!currentTask) return;

    const isCorrect = (decision === 'archive' && !currentTask.isCursed) || 
                      (decision === 'purge' && currentTask.isCursed);

    if (isCorrect) {
      setStats(prev => ({ 
        ...prev, 
        score: prev.score + 100, 
        sortedCount: prev.sortedCount + 1,
        ramUsage: Math.max(0, prev.ramUsage - 5)
      }));
      playSound(660, 'sine', 0.1);
    } else {
      setStats(prev => ({ 
        ...prev, 
        ramUsage: Math.min(100, prev.ramUsage + 15) 
      }));
      setIsGlitching(true);
      playSound(150, 'sawtooth', 0.3);
      spawnPopup();
      setTimeout(() => setIsGlitching(false), 500);
    }

    setCurrentTask(generateTask());
  };

  const closePopup = (id: string) => {
    setPopups(prev => prev.filter(p => p.id !== id));
    playSound(400, 'sine', 0.05);
  };

  if (gameState === GameState.BOOT) {
    return (
      <div className="bg-black w-full h-full flex items-center justify-center text-white font-mono cursor-pointer" onClick={handleBoot}>
        <div className="space-y-2">
          <p>ARCHIVE BIOS v0.95 (C) 1995</p>
          <p>Memory Check: 640KB OK</p>
          <p>Detecting IDE drives... OK</p>
          <p>Initializing content_guard.sys...</p>
          <p className="animate-pulse mt-8">CLICK TO START_</p>
        </div>
      </div>
    );
  }

  if (gameState === GameState.GAMEOVER) {
    return <BSOD onRestart={() => setGameState(GameState.BOOT)} />;
  }

  return (
    <div className="desktop-container scanlines">
      <div className={`virtual-monitor ${isGlitching ? 'glitch-active' : ''}`}>
        <div className="crt-overlay"></div>
        
        {/* Desktop Icons */}
        <div className="p-4 grid grid-cols-1 gap-8 w-20">
          <MyComputerIcon />
          <FolderIcon name="Trash" />
          <div onClick={startModeration} className="flex flex-col items-center gap-1 w-16 group cursor-pointer">
             <div className="w-10 h-10 win95-bg win95-border-outset flex items-center justify-center p-1 bg-red-800">
                <div className="text-white font-bold text-xs">MOD</div>
             </div>
             <span className="text-white text-xs px-1 group-hover:bg-[#000080]">Archive_95</span>
          </div>
        </div>

        {/* Main Moderation Window */}
        {gameState === GameState.PLAYING && currentTask && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] z-50">
            <Window title={`MODERATION_TERMINAL - ${currentTask.metadata.subject}`} onClose={() => setGameState(GameState.DESKTOP)}>
              <div className="flex-grow flex flex-col gap-4">
                <div className="win95-border-inset bg-black aspect-video flex items-center justify-center overflow-hidden relative">
                  <img 
                    src={currentTask.url} 
                    alt="Review" 
                    className="w-full h-full object-cover"
                    style={{ filter: currentTask.filter }}
                  />
                  {currentTask.isCursed && (
                    <div className="absolute inset-0 opacity-20 bg-red-900 pointer-events-none mix-blend-overlay"></div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="win95-border-inset p-2 bg-gray-100 text-xs font-mono space-y-1 h-24 overflow-y-auto">
                      <p>FILE_ID: {currentTask.id}</p>
                      <p>DANGER_LEVEL: {currentTask.metadata.dangerLevel}%</p>
                      <p>STAMP: {currentTask.metadata.timestamp}</p>
                      <p>VERDICT: PENDING...</p>
                   </div>
                   <div className="space-y-4">
                      <div className="win95-border-inset p-2 bg-gray-200">
                        <p className="text-xs font-bold mb-1">RAM USAGE</p>
                        <div className="h-4 bg-gray-400 win95-border-inset relative">
                          <div 
                            className={`h-full transition-all duration-300 ${stats.ramUsage > 80 ? 'bg-red-600' : stats.ramUsage > 50 ? 'bg-yellow-500' : 'bg-green-600'}`}
                            style={{ width: `${stats.ramUsage}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-right font-bold text-xl">
                        SCORE: {stats.score}
                      </div>
                   </div>
                </div>

                <div className="flex gap-4 mt-auto">
                  <button 
                    onClick={() => handleDecision('archive')}
                    className="flex-grow h-12 win95-bg win95-border-outset active:win95-border-inset font-bold text-lg hover:bg-gray-100"
                  >
                    [ ARCHIVE ]
                  </button>
                  <button 
                    onClick={() => handleDecision('purge')}
                    className="flex-grow h-12 win95-bg win95-border-outset active:win95-border-inset font-bold text-lg hover:bg-gray-100 text-red-700"
                  >
                    [ PURGE ]
                  </button>
                </div>
              </div>
            </Window>
          </div>
        )}

        {/* Popups */}
        {popups.map((popup) => (
          <div 
            key={popup.id} 
            className="absolute z-[100] w-72"
            style={{ left: popup.x, top: popup.y }}
          >
            <Window title={popup.title} onClose={() => closePopup(popup.id)}>
              <div className="flex gap-4 items-start p-2">
                <div className="w-10 h-10 flex-shrink-0 bg-red-600 win95-border-outset flex items-center justify-center text-white font-bold text-xl">
                  {popup.type === 'error' ? '!' : '?'}
                </div>
                <div className="text-sm">
                  <p className="font-bold mb-2">{popup.message}</p>
                  <button 
                    onClick={() => closePopup(popup.id)}
                    className="win95-bg win95-border-outset px-4 py-1 active:win95-border-inset float-right"
                  >
                    OK
                  </button>
                </div>
              </div>
            </Window>
          </div>
        ))}

        <Taskbar />
      </div>
    </div>
  );
};

export default App;
