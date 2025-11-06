"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type TextAnimation = "fade" | "slide" | "zoom" | "bounce" | "typewriter" | "glitch" | "rotate" | "wave";
type Transition = "none" | "fade" | "swipe" | "zoom" | "blur";
type SoundEffect = "whoosh" | "pop" | "click" | "tada" | "none";

interface TextElement {
  id: string;
  text: string;
  animation: TextAnimation;
  x: number;
  y: number;
  fontSize: number;
  color: string;
  fontWeight: string;
}

export default function Home() {
  const [textElements, setTextElements] = useState<TextElement[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [selectedAnimation, setSelectedAnimation] = useState<TextAnimation>("fade");
  const [selectedTransition, setSelectedTransition] = useState<Transition>("fade");
  const [selectedSound, setSelectedSound] = useState<SoundEffect>("whoosh");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fontSize, setFontSize] = useState(48);
  const [textColor, setTextColor] = useState("#ffffff");
  const [fontWeight, setFontWeight] = useState("700");

  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});

  useEffect(() => {
    // Initialize audio elements
    audioRefs.current = {
      whoosh: new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACA'),
      pop: new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACA'),
      click: new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACA'),
      tada: new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACA'),
    };
  }, []);

  const playSound = (sound: SoundEffect) => {
    if (sound !== "none" && audioRefs.current[sound]) {
      try {
        const audio = audioRefs.current[sound];
        audio.currentTime = 0;
        audio.volume = 0.3;
        audio.play().catch(() => {});
      } catch (e) {}
    }
  };

  const addTextElement = () => {
    if (!currentText.trim()) return;

    const newElement: TextElement = {
      id: Date.now().toString(),
      text: currentText,
      animation: selectedAnimation,
      x: 50,
      y: 50 + (textElements.length * 80),
      fontSize: fontSize,
      color: textColor,
      fontWeight: fontWeight,
    };

    setTextElements([...textElements, newElement]);
    setCurrentText("");
    playSound(selectedSound);
  };

  const deleteElement = (id: string) => {
    setTextElements(textElements.filter(el => el.id !== id));
  };

  const startPlayback = () => {
    setIsPlaying(true);
    setCurrentIndex(0);
  };

  const stopPlayback = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  useEffect(() => {
    if (isPlaying && currentIndex < textElements.length) {
      playSound(selectedSound);
      const timer = setTimeout(() => {
        setCurrentIndex(currentIndex + 1);
      }, 2000);
      return () => clearTimeout(timer);
    } else if (isPlaying && currentIndex >= textElements.length) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentIndex, textElements.length, selectedSound]);

  const getAnimationVariants = (animation: TextAnimation) => {
    const variants: any = {
      fade: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      },
      slide: {
        initial: { x: -100, opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: 100, opacity: 0 },
      },
      zoom: {
        initial: { scale: 0, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        exit: { scale: 0, opacity: 0 },
      },
      bounce: {
        initial: { y: -100, opacity: 0 },
        animate: { y: 0, opacity: 1, transition: { type: "spring", bounce: 0.5 } },
        exit: { y: 100, opacity: 0 },
      },
      typewriter: {
        initial: { width: 0 },
        animate: { width: "auto" },
        exit: { opacity: 0 },
      },
      glitch: {
        initial: { x: -5, opacity: 0 },
        animate: {
          x: [0, -2, 2, -2, 0],
          opacity: 1,
          transition: { duration: 0.5 }
        },
        exit: { opacity: 0 },
      },
      rotate: {
        initial: { rotate: -180, opacity: 0 },
        animate: { rotate: 0, opacity: 1 },
        exit: { rotate: 180, opacity: 0 },
      },
      wave: {
        initial: { y: 0, opacity: 0 },
        animate: {
          y: [0, -10, 0, -10, 0],
          opacity: 1,
          transition: { duration: 0.8 }
        },
        exit: { opacity: 0 },
      },
    };
    return variants[animation];
  };

  const getTransitionStyle = () => {
    const transitions: any = {
      none: {},
      fade: { transition: { duration: 0.5 } },
      swipe: { transition: { type: "spring", stiffness: 300, damping: 30 } },
      zoom: { transition: { duration: 0.3 } },
      blur: { transition: { duration: 0.4 } },
    };
    return transitions[selectedTransition];
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="bg-zinc-900 border-b border-zinc-800 px-6 py-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
          CapCut Video Editor
        </h1>
      </header>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Left Panel - Controls */}
        <div className="w-80 bg-zinc-900 border-r border-zinc-800 p-6 overflow-y-auto">
          <h2 className="text-lg font-semibold mb-4">Add Text</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-2">Text Content</label>
              <input
                type="text"
                value={currentText}
                onChange={(e) => setCurrentText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTextElement()}
                className="w-full px-3 py-2 bg-zinc-800 rounded border border-zinc-700 focus:border-purple-500 focus:outline-none"
                placeholder="Enter your text..."
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Animation</label>
              <select
                value={selectedAnimation}
                onChange={(e) => setSelectedAnimation(e.target.value as TextAnimation)}
                className="w-full px-3 py-2 bg-zinc-800 rounded border border-zinc-700 focus:border-purple-500 focus:outline-none"
              >
                <option value="fade">Fade</option>
                <option value="slide">Slide</option>
                <option value="zoom">Zoom</option>
                <option value="bounce">Bounce</option>
                <option value="typewriter">Typewriter</option>
                <option value="glitch">Glitch</option>
                <option value="rotate">Rotate</option>
                <option value="wave">Wave</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2">Transition</label>
              <select
                value={selectedTransition}
                onChange={(e) => setSelectedTransition(e.target.value as Transition)}
                className="w-full px-3 py-2 bg-zinc-800 rounded border border-zinc-700 focus:border-purple-500 focus:outline-none"
              >
                <option value="none">None</option>
                <option value="fade">Fade</option>
                <option value="swipe">Swipe</option>
                <option value="zoom">Zoom</option>
                <option value="blur">Blur</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2">Sound Effect</label>
              <select
                value={selectedSound}
                onChange={(e) => setSelectedSound(e.target.value as SoundEffect)}
                className="w-full px-3 py-2 bg-zinc-800 rounded border border-zinc-700 focus:border-purple-500 focus:outline-none"
              >
                <option value="none">None</option>
                <option value="whoosh">Whoosh</option>
                <option value="pop">Pop</option>
                <option value="click">Click</option>
                <option value="tada">Tada</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2">Font Size: {fontSize}px</label>
              <input
                type="range"
                min="20"
                max="120"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Font Weight</label>
              <select
                value={fontWeight}
                onChange={(e) => setFontWeight(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-800 rounded border border-zinc-700 focus:border-purple-500 focus:outline-none"
              >
                <option value="400">Normal</option>
                <option value="500">Medium</option>
                <option value="600">Semi Bold</option>
                <option value="700">Bold</option>
                <option value="900">Black</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2">Color</label>
              <input
                type="color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="w-full h-10 bg-zinc-800 rounded border border-zinc-700 cursor-pointer"
              />
            </div>

            <button
              onClick={addTextElement}
              className="w-full py-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded font-semibold hover:opacity-90 transition"
            >
              Add Text
            </button>
          </div>

          {/* Timeline */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Timeline</h3>
            <div className="space-y-2">
              {textElements.map((element, index) => (
                <div
                  key={element.id}
                  className={`p-3 bg-zinc-800 rounded flex justify-between items-center ${
                    isPlaying && index === currentIndex ? 'ring-2 ring-purple-500' : ''
                  }`}
                >
                  <div className="flex-1 truncate">
                    <div className="text-sm font-medium">{element.text}</div>
                    <div className="text-xs text-zinc-400">{element.animation}</div>
                  </div>
                  <button
                    onClick={() => deleteElement(element.id)}
                    className="ml-2 px-2 py-1 bg-red-500/20 text-red-400 rounded text-sm hover:bg-red-500/30"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Panel - Preview */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 bg-zinc-950 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-full h-full max-w-4xl max-h-[600px] bg-black rounded-lg overflow-hidden shadow-2xl">
                {!isPlaying ? (
                  // Edit mode - show all elements
                  textElements.map((element) => (
                    <motion.div
                      key={element.id}
                      initial={{ opacity: 0.7 }}
                      animate={{ opacity: 1 }}
                      className="absolute cursor-move"
                      style={{
                        left: `${element.x}%`,
                        top: `${element.y}%`,
                        fontSize: `${element.fontSize}px`,
                        color: element.color,
                        fontWeight: element.fontWeight,
                        textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
                      }}
                    >
                      {element.text}
                    </motion.div>
                  ))
                ) : (
                  // Playback mode - show one at a time with animations
                  <AnimatePresence mode="wait">
                    {currentIndex < textElements.length && (
                      <motion.div
                        key={textElements[currentIndex].id}
                        {...getAnimationVariants(textElements[currentIndex].animation)}
                        {...getTransitionStyle()}
                        className="absolute"
                        style={{
                          left: `${textElements[currentIndex].x}%`,
                          top: `${textElements[currentIndex].y}%`,
                          fontSize: `${textElements[currentIndex].fontSize}px`,
                          color: textElements[currentIndex].color,
                          fontWeight: textElements[currentIndex].fontWeight,
                          textShadow: '2px 2px 8px rgba(0,0,0,0.8)',
                        }}
                      >
                        {textElements[currentIndex].text}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-zinc-900 border-t border-zinc-800 px-6 py-4">
            <div className="flex items-center justify-center gap-4">
              {!isPlaying ? (
                <button
                  onClick={startPlayback}
                  disabled={textElements.length === 0}
                  className="px-8 py-3 bg-purple-600 rounded-lg font-semibold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  ▶ Play Preview
                </button>
              ) : (
                <button
                  onClick={stopPlayback}
                  className="px-8 py-3 bg-red-600 rounded-lg font-semibold hover:bg-red-700 transition"
                >
                  ⏹ Stop
                </button>
              )}
              {isPlaying && (
                <div className="text-sm text-zinc-400">
                  {currentIndex + 1} / {textElements.length}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel - Tips */}
        <div className="w-80 bg-zinc-900 border-l border-zinc-800 p-6">
          <h2 className="text-lg font-semibold mb-4">Animation Tips</h2>
          <div className="space-y-4 text-sm text-zinc-300">
            <div className="p-3 bg-zinc-800 rounded">
              <h3 className="font-semibold text-purple-400 mb-1">Fade</h3>
              <p>Smooth opacity transition - perfect for elegant titles</p>
            </div>
            <div className="p-3 bg-zinc-800 rounded">
              <h3 className="font-semibold text-pink-400 mb-1">Slide</h3>
              <p>Dynamic side entrance - great for intros</p>
            </div>
            <div className="p-3 bg-zinc-800 rounded">
              <h3 className="font-semibold text-cyan-400 mb-1">Zoom</h3>
              <p>Scale effect - adds emphasis and energy</p>
            </div>
            <div className="p-3 bg-zinc-800 rounded">
              <h3 className="font-semibold text-green-400 mb-1">Bounce</h3>
              <p>Spring animation - playful and attention-grabbing</p>
            </div>
            <div className="p-3 bg-zinc-800 rounded">
              <h3 className="font-semibold text-yellow-400 mb-1">Glitch</h3>
              <p>Digital distortion - modern and edgy</p>
            </div>
            <div className="p-3 bg-zinc-800 rounded">
              <h3 className="font-semibold text-red-400 mb-1">Wave</h3>
              <p>Floating motion - smooth and rhythmic</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
