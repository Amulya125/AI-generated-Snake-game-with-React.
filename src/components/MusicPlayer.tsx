import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'AI_GEN_ALPHA.wav', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'NEURAL_BEAT_09.mp3', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'SYNTH_GHOST.flac', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play blocked:", e));
    }
  }, [currentTrackIndex, isPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play blocked:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    playNext();
  };

  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <div className="w-full max-w-md p-6 bg-black/90 neon-border-magenta flex flex-col space-y-4">
      <audio
        ref={audioRef}
        src={currentTrack.src}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="flex items-center justify-between border-b border-magenta/30 pb-2">
        <div className="flex flex-col">
          <span className="text-xs text-magenta/60 tracking-widest">AUDIO_STREAM_ACTIVE</span>
          <span className="text-lg neon-text-magenta truncate w-48" data-text={currentTrack.title}>
            {currentTrack.title}
          </span>
        </div>
        <div className="flex space-x-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div 
              key={i} 
              className={`w-1 h-4 ${isPlaying ? 'bg-magenta animate-pulse' : 'bg-magenta/20'}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-magenta/20 relative">
        <div 
          className="absolute top-0 left-0 h-full bg-magenta shadow-[0_0_8px_#ff00ff]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center space-x-6">
          <button onClick={playPrev} className="text-magenta hover:text-white transition-all cursor-pointer drop-shadow-[0_0_8px_#ff00ff] hover:drop-shadow-[0_0_12px_#ffffff] hover:scale-110">
            <SkipBack size={28} />
          </button>
          
          <button 
            onClick={togglePlay} 
            className="w-14 h-14 rounded-full border-2 border-magenta flex items-center justify-center text-magenta hover:bg-magenta hover:text-black transition-all cursor-pointer shadow-[0_0_15px_#ff00ff,inset_0_0_10px_#ff00ff] hover:shadow-[0_0_25px_#ff00ff,inset_0_0_15px_#ff00ff] scale-110"
          >
            {isPlaying ? <Pause size={28} className="drop-shadow-[0_0_5px_currentColor]" /> : <Play size={28} className="ml-1 drop-shadow-[0_0_5px_currentColor]" />}
          </button>
          
          <button onClick={playNext} className="text-magenta hover:text-white transition-all cursor-pointer drop-shadow-[0_0_8px_#ff00ff] hover:drop-shadow-[0_0_12px_#ffffff] hover:scale-110">
            <SkipForward size={28} />
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button onClick={() => setIsMuted(!isMuted)} className="text-magenta/70 hover:text-magenta cursor-pointer hover:drop-shadow-[0_0_8px_#ff00ff] transition-all">
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="w-20 h-1 bg-magenta/20 appearance-none cursor-pointer shadow-[0_0_5px_#ff00ff] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-magenta [&::-webkit-slider-thumb]:shadow-[0_0_10px_#ff00ff]"
          />
        </div>
      </div>
    </div>
  );
}
