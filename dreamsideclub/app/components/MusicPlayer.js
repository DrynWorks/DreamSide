"use client";
import { useEffect, useRef, useState } from "react";

export default function MusicPlayer() {
  const [visible, setVisible] = useState(true);
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef(null);

  useEffect(() => {
    const initPlayer = () => {
      playerRef.current = new window.YT.Player("yt-player-hidden", {
        height: "1",
        width: "1",
        playerVars: {
          listType: "playlist",
          list: "PLjc7AFgJy25b03aCRT9rmCzUTGHx1Hnlt",
          autoplay: 0,
        },
        events: {
          onStateChange: (e) => {
            setPlaying(e.data === window.YT.PlayerState.PLAYING);
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      if (!document.getElementById("yt-api-script")) {
        const tag = document.createElement("script");
        tag.id = "yt-api-script";
        tag.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(tag);
      }
      window.onYouTubeIframeAPIReady = initPlayer;
    }
  }, []);

  const togglePlay = () => {
    if (!playerRef.current) return;
    if (playing) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };

  const prev = () => playerRef.current?.previousVideo();
  const next = () => playerRef.current?.nextVideo();

  if (!visible) return null;

  return (
    <>
      <div id="yt-player-hidden" className="absolute -top-[9999px] -left-[9999px] w-px h-px overflow-hidden" />
      <div className="fixed bottom-5 right-5 bg-[#0d0d0d] border border-[#1a1a1a] border-t-2 border-t-[#8B0000] z-50 shadow-2xl px-4 py-3 flex items-center gap-4">
        <span className="text-[8px] tracking-[3px] uppercase text-[#8B0000] whitespace-nowrap">DreamSide Radio</span>

        <div className="flex items-center gap-3">
          <button onClick={prev} className="text-[#555] hover:text-white transition-colors text-sm" title="Anterior">
            ⏮
          </button>
          <button onClick={togglePlay} className="text-white hover:text-[#8B0000] transition-colors text-base" title={playing ? "Pausar" : "Play"}>
            {playing ? "⏸" : "▶"}
          </button>
          <button onClick={next} className="text-[#555] hover:text-white transition-colors text-sm" title="Próximo">
            ⏭
          </button>
        </div>

        <a
          href="https://www.youtube.com/@Dryn.k"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#555] hover:text-[#8B0000] transition-colors"
          title="Canal no YouTube"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
          </svg>
        </a>

        <button onClick={() => setVisible(false)} className="text-[#555] hover:text-white text-xs transition-colors" title="Fechar">
          ✕
        </button>
      </div>
    </>
  );
}
