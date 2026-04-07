"use client";
import { useState } from "react";

export default function MusicPlayer() {
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed bottom-5 right-5 w-[300px] bg-[#0d0d0d] border border-[#1a1a1a] border-t-2 border-t-[#8B0000] z-50 shadow-2xl">
      <div className="flex items-center justify-between px-3 py-2 border-b border-[#1a1a1a]">
        <span className="text-[8px] tracking-[3px] uppercase text-[#8B0000]">▶ DreamSide Radio</span>
        <div className="flex gap-3 items-center">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-[#555] hover:text-white text-xs transition-colors"
          >
            {expanded ? "▼" : "▲"}
          </button>
          <button
            onClick={() => setVisible(false)}
            className="text-[#555] hover:text-white text-xs transition-colors"
          >
            ✕
          </button>
        </div>
      </div>

      {expanded && (
        <iframe
          src="https://www.youtube.com/embed/videoseries?list=PLjc7AFgJy25b03aCRT9rmCzUTGHx1Hnlt&autoplay=1"
          width="300"
          height="160"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="block"
        />
      )}

      <div className="flex items-center gap-3 px-3 py-2">
        <div className="w-2 h-2 rounded-full bg-[#8B0000] animate-pulse"></div>
        <span className="text-[10px] text-[#666] tracking-wide">Tocando agora — DreamSide Playlist</span>
      </div>
    </div>
  );
}