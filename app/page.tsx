"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Music, VolumeX, Infinity as InfinityIcon, Sparkles } from "lucide-react";

// ==============================================
// 👇 CUSTOMIZATION ZONE 👇
// ==============================================

const PARTNER_NAME = "My Love"; 
const YEAR = 2026;

// STAGE 0: THE OPENING
const INTRO_LINES = [
  "Hey...",
  "Can I steal you for a minute?",
  "Before the world gets loud...",
  "I want to tell you something.",
  "Something important."
];

// STAGE 1: FLOATING TEXTS (The "Flood" of Love)
const REASONS_I_LOVE_YOU = [
  "Your beautiful soul",
  "The sparkle in your eyes",
  "Your patience with me",
  "My safe harbor",
  "Your endless kindness",
  "Holding your hand",
  "Dreaming of our future",
  "Your warmth",
  "My best friend",
  "The way you care",
  "Your ambition",
  "Your silly jokes",
  "How you make coffee",
  "Your voice",
  "Just being you",
  "Every little thing you do"
];

// STAGE 2: THE CONFESSION (NEW! The "Admiration" Section)
// This appears after the floating text.
const SECRET_LINES = [
  "But the truth is...",
  "Long before we ever got here...",
  "I was already quietly admiring you.",
  "You were the ideal I held in my mind.",
  "You were there, living in my thoughts...",
  "Even when you had no idea."
];

// STAGE 3: THE DEEP INTERLUDE
const INTERLUDE_TEXT = "And now, you are finally mine.";

// STAGE 4: THE PROMISE BUTTON
const PROMISE_TEXT = "I have a question for you...";
const BUTTON_TEXT = "Open My Heart";

// STAGE 5: THE LETTER
const THE_LETTER = `
My Dearest,<br/><br/>
I sat down to write this and realized that a simple "Happy New Year" doesn't even scratch the surface of what I feel for you.<br/><br/>
We are walking into ${YEAR}, and for the first time in my life, I'm not scared of the future. How could I be? I have you. You are the architect of my happiness and the keeper of my peace.<br/><br/>
I love you not just for who you are, but for who I am when I am with you. You make me want to be better, stronger, and kinder.<br/><br/>
Looking back at everything we've been through, I realize that every moment was leading me to you. You are my clarity in the chaos.<br/><br/>
This coming year is going to be our year. Whether we are building our home, chasing our dreams, or just sitting in silence—it's all magic to me because it's with you.<br/><br/>
Thank you for choosing me. I will choose you, over and over, forever.<br/><br/>
Yours always,<br/>
Muhammad
`;

// ==============================================
// 👆 END OF CUSTOMIZATION 👆
// ==============================================

export default function Home() {
  // Stages: 0=Intro, 1=Reasons, 2=Secret, 3=Interlude, 4=Promise, 5=Letter
  const [stage, setStage] = useState(0); 
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [hearts, setHearts] = useState<{id: number, left: number, delay: number}[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
    }));
    setHearts(newHearts);
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.pause();
      else audioRef.current.play().catch(e => console.log(e));
      setIsPlaying(!isPlaying);
    }
  };

  // --- STAGE 0: INTRO SEQUENCE ---
  const IntroView = () => {
    const [lineIndex, setLineIndex] = useState(0);

    useEffect(() => {
      if (lineIndex < INTRO_LINES.length) {
        const timer = setTimeout(() => setLineIndex(prev => prev + 1), 3500);
        return () => clearTimeout(timer);
      } else {
        setTimeout(() => setStage(1), 1000);
      }
    }, [lineIndex]);

    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center">
        <AnimatePresence mode="wait">
          {lineIndex < INTRO_LINES.length && (
            <motion.h1
              key={lineIndex}
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
              transition={{ duration: 1.2 }}
              className="text-2xl md:text-4xl font-light text-rose-100 leading-relaxed font-serif tracking-wide"
            >
              {INTRO_LINES[lineIndex]}
            </motion.h1>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // --- STAGE 1: FLOATING REASONS ---
  const ReasonsView = () => {
    useEffect(() => {
      const timer = setTimeout(() => setStage(2), 18000); 
      return () => clearTimeout(timer);
    }, []);

    return (
      <div className="h-full relative overflow-hidden flex items-center justify-center">
        <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 z-0 flex items-center justify-center"
        >
             <div className="w-64 h-64 bg-rose-600/20 blur-[100px] rounded-full animate-pulse-slow"></div>
        </motion.div>

        <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl text-rose-200/50 z-10 font-light tracking-[0.2em] uppercase text-center px-4"
        >
            Everything I love about you
        </motion.h2>

        {REASONS_I_LOVE_YOU.map((text, i) => (
          <motion.div
            key={i}
            initial={{ y: "110vh", x: Math.random() * 40 - 20 + "vw", opacity: 0, scale: 0.5 }}
            animate={{ 
                y: "-10vh", 
                opacity: [0, 1, 1, 0],
                scale: 1 
            }}
            transition={{ 
                duration: 12 + Math.random() * 6, 
                delay: i * 0.5, 
                ease: "linear" 
            }}
            className="absolute text-2xl md:text-4xl font-serif text-white/90 whitespace-nowrap z-20 pointer-events-none drop-shadow-lg"
            style={{ left: `${Math.random() * 80 + 10}%` }}
          >
            {text}
          </motion.div>
        ))}
      </div>
    );
  };

  // --- STAGE 2: THE CONFESSION (NEW) ---
  const SecretView = () => {
    const [lineIndex, setLineIndex] = useState(0);

    useEffect(() => {
      if (lineIndex < SECRET_LINES.length) {
        const timer = setTimeout(() => setLineIndex(prev => prev + 1), 4000); // Slow read time
        return () => clearTimeout(timer);
      } else {
        setTimeout(() => setStage(3), 1500);
      }
    }, [lineIndex]);

    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-rose-950/20">
        <AnimatePresence mode="wait">
          {lineIndex < SECRET_LINES.length && (
            <motion.div
              key={lineIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="max-w-3xl"
            >
              <Sparkles className="w-8 h-8 text-rose-300 mx-auto mb-6 opacity-50 animate-pulse" />
              <p className="text-2xl md:text-4xl font-light text-rose-50 leading-loose font-serif italic">
                "{SECRET_LINES[lineIndex]}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // --- STAGE 3: INTERLUDE ---
  const InterludeView = () => {
      useEffect(() => {
          const timer = setTimeout(() => setStage(4), 5000);
          return () => clearTimeout(timer);
      }, []);

      return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full flex items-center justify-center p-8 text-center"
        >
            <motion.p 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 2 }}
                className="text-2xl md:text-4xl text-rose-100 font-light"
            >
                {INTERLUDE_TEXT}
            </motion.p>
        </motion.div>
      )
  }

  // --- STAGE 4: THE PROMISE ---
  const PromiseView = () => {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center z-20 relative">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, type: "spring" }}
        >
          <InfinityIcon className="w-20 h-20 text-rose-400 mx-auto mb-8 drop-shadow-[0_0_15px_rgba(251,113,133,0.6)]" />
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-2xl md:text-3xl font-serif leading-relaxed text-rose-50 mb-12"
        >
          {PROMISE_TEXT}
        </motion.h1>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          onClick={() => setStage(5)}
          className="px-10 py-4 border border-rose-300/40 rounded-full text-rose-100 uppercase tracking-widest text-sm backdrop-blur-sm"
        >
          {BUTTON_TEXT}
        </motion.button>
      </div>
    );
  };

  // --- STAGE 5: THE LETTER ---
  const LetterView = () => {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="min-h-full flex items-center justify-center p-4 md:p-6 z-20 relative"
      >
        <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            // Inline style used to guarantee readability
            style={{ backgroundColor: '#fff0f5' }} 
            className="max-w-2xl w-full p-8 md:p-12 rounded-sm shadow-2xl relative overflow-hidden"
        >
            <div className="absolute top-2 left-2 right-2 bottom-2 border border-rose-900/10 pointer-events-none"></div>

            <div className="prose prose-lg max-w-none text-left">
                <h2 style={{ color: '#881337' }} className="text-3xl font-serif mb-6 italic">
                    My Wish for You
                </h2>
                
                {/* Inline style for black text */}
                <div 
                    style={{ color: '#2c0b0e' }} 
                    className="font-serif leading-loose text-lg whitespace-pre-line"
                    dangerouslySetInnerHTML={{ __html: THE_LETTER }}
                />
            </div>

            <div className="mt-12 flex justify-center items-center gap-4 opacity-60">
                <div className="h-[1px] w-12 bg-rose-900"></div>
                <Heart fill="#881337" className="text-rose-900 w-4 h-4" />
                <div className="h-[1px] w-12 bg-rose-900"></div>
            </div>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <main className="h-screen w-screen overflow-hidden bg-[#0f0505] text-white relative font-sans selection:bg-rose-500/30">
      
      {/* GLOBAL BACKGROUND PARTICLES */}
      <div className="fixed inset-0 pointer-events-none z-0">
         <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-rose-900/10 rounded-full blur-[100px]"></div>
         
         {hearts.map((h) => (
             <motion.div
                key={h.id}
                initial={{ y: "110vh", opacity: 0 }}
                animate={{ y: "-10vh", opacity: [0, 0.3, 0] }}
                transition={{ 
                    duration: 15 + Math.random() * 10, 
                    repeat: Infinity, 
                    delay: h.delay,
                    ease: "linear"
                }}
                className="absolute text-rose-500/20"
                style={{ left: `${h.left}%` }}
             >
                 <Heart fill="currentColor" size={10 + Math.random() * 20} />
             </motion.div>
         ))}
      </div>

      {/* MUSIC PLAYER */}
      <div className="fixed top-6 right-6 z-50">
         <button onClick={toggleMusic} className="p-3 bg-white/5 backdrop-blur-md rounded-full hover:bg-white/10 transition border border-white/10 group">
           {isPlaying ? 
             <Music className="text-rose-300 w-5 h-5 animate-pulse" /> : 
             <VolumeX className="text-slate-500 w-5 h-5 group-hover:text-rose-200" />
           }
         </button>
         <audio ref={audioRef} src="/music.mp3" loop />
      </div>
        
      {/* MAIN CONTENT AREA */}
      <div className="relative z-10 h-full w-full">
        <AnimatePresence mode="wait">
            {stage === 0 && <IntroView key="intro" />}
            {stage === 1 && <ReasonsView key="reasons" />}
            {stage === 2 && <SecretView key="secret" />}
            {stage === 3 && <InterludeView key="interlude" />}
            {stage === 4 && <PromiseView key="promise" />}
            {stage === 5 && <LetterView key="letter" />}
        </AnimatePresence>
      </div>

    </main>
  );
}