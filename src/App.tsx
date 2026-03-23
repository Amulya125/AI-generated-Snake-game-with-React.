/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 font-mono relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* CRT Effects */}
      <div className="static-noise"></div>
      <div className="scanlines"></div>
      <div className="crt-flicker"></div>

      {/* Header */}
      <header className="absolute top-8 left-0 w-full text-center z-10 pointer-events-none">
        <h1 className="text-4xl md:text-6xl font-bold glitch-text tracking-widest" data-text="NEON GLITCH SERPENT">
          NEON GLITCH SERPENT
        </h1>
        <p className="text-magenta-500 mt-2 tracking-[0.3em] text-sm md:text-base opacity-80">
          SYS.VER_3.1.4 // AUDIO_LINK_ESTABLISHED
        </p>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-6xl flex flex-col lg:flex-row items-center justify-center gap-12 mt-24 z-20 screen-tear">
        
        {/* Left Side - Music Player */}
        <div className="w-full lg:w-1/3 flex justify-center lg:justify-end">
          <MusicPlayer />
        </div>

        {/* Center/Right - Snake Game */}
        <div className="w-full lg:w-2/3 flex justify-center lg:justify-start">
          <SnakeGame />
        </div>

      </main>

      {/* Footer Details */}
      <footer className="absolute bottom-4 left-4 text-xs text-cyan-500/50 tracking-widest pointer-events-none z-10">
        [SECURE_CONNECTION] // ENCRYPTED_PAYLOAD_ACTIVE
      </footer>
      <footer className="absolute bottom-4 right-4 text-xs text-magenta-500/50 tracking-widest pointer-events-none z-10">
        MEM_ALLOC: 0x00F4B2 // CORE_STATUS: NOMINAL
      </footer>
    </div>
  );
}
