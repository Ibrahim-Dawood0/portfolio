"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { m } from "framer-motion";
import { useAudio } from "@/context/AudioContext";

export const AmbientAudioPlayer = () => {
  const { isPlaying, toggleAudio } = useAudio();

  return (
    <button
      onClick={toggleAudio}
      title={isPlaying ? "Mute Background Music" : "Play Background Music"}
      aria-label={isPlaying ? "Mute Background Music" : "Play Background Music"}
      className="group relative flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] lg:min-h-[34px] lg:min-w-[34px] p-2 rounded-full bg-[#10171D]/90 hover:bg-[#10171D] border border-white/10 hover:border-[#DDA15E]/60 backdrop-blur-xl text-xs font-mono transition-all duration-300 shadow-md active:scale-95 cursor-pointer"
    >
      <div className="relative flex items-center justify-center w-4 h-4 text-[#DDA15E]">
        {isPlaying ? (
          <Volume2 className="w-4 h-4 animate-pulse text-[#DDA15E]" />
        ) : (
          <VolumeX className="w-4 h-4 text-gray-400 group-hover:text-[#DDA15E] transition-colors" />
        )}
      </div>

      {/* Show equalizer bars only while audio is actively playing */}
      {isPlaying && (
        <div className="flex items-end gap-[2px] h-3 px-0.5">
          {[0.5, 1.0, 0.4, 0.8].map((_, i) => (
            <m.span
              key={i}
              animate={{ height: ["30%", "100%", "40%", "80%", "30%"] }}
              transition={{
                duration: 1.2 + i * 0.3,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
              className="w-[2px] rounded-full bg-[#DDA15E]"
            />
          ))}
        </div>
      )}
    </button>
  );
};
