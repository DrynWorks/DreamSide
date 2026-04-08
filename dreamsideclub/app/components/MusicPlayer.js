"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const CHANNEL_URL = "https://www.youtube.com/@Dryn.k";
const PLAYLIST_ID = "PLjc7AFgJy25b03aCRT9rmCzUTGHx1Hnlt";

function loadYouTubeApi() {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return;

    if (window.YT?.Player) {
      resolve(window.YT);
      return;
    }

    const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.body.appendChild(script);
    }

    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve(window.YT);
    };
  });
}

export default function MusicPlayer() {
  const playerRef = useRef(null);
  const intervalRef = useRef(null);
  const [minimized, setMinimized] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [title, setTitle] = useState("DreamSide Radio");

  useEffect(() => {
    let mounted = true;

    async function setupPlayer() {
      const YT = await loadYouTubeApi();
      if (!mounted || !YT?.Player) return;

      playerRef.current = new YT.Player("dreamside-hidden-player", {
        height: "1",
        width: "1",
        playerVars: {
          autoplay: 0,
          controls: 0,
          playsinline: 1,
          rel: 0,
          listType: "playlist",
          list: PLAYLIST_ID,
        },
        events: {
          onReady: (event) => {
            if (!mounted) return;
            setReady(true);
            const data = event.target.getVideoData?.();
            if (data?.title) setTitle(data.title);
          },
          onStateChange: (event) => {
            if (!mounted) return;
            setPlaying(event.data === YT.PlayerState.PLAYING);
            const data = event.target.getVideoData?.();
            if (data?.title) setTitle(data.title);
          },
        },
      });

      intervalRef.current = window.setInterval(() => {
        const data = playerRef.current?.getVideoData?.();
        if (data?.title) setTitle(data.title);
      }, 1800);
    }

    setupPlayer();

    return () => {
      mounted = false;
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      playerRef.current?.destroy?.();
    };
  }, []);

  function togglePlayback() {
    if (!playerRef.current) return;
    if (playing) playerRef.current.pauseVideo();
    else playerRef.current.playVideo();
  }

  return (
    <>
      <div id="dreamside-hidden-player" className="fixed left-[-9999px] top-[-9999px]" />

      <div className="fixed bottom-3 right-3 z-50 w-[calc(100vw-1.5rem)] max-w-[320px]">
        {minimized ? (
          <button
            onClick={() => setMinimized(false)}
            className="flex w-full items-center justify-between rounded-full border border-white/10 bg-[#0b0b0b]/95 px-4 py-3 text-left shadow-[0_16px_40px_rgba(0,0,0,0.38)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${playing ? "bg-[#d04b37] animate-pulse" : "bg-white/20"}`} />
              <span className="text-[10px] uppercase tracking-[0.22em] text-white/72">
                {playing ? "Tocando" : "Player"}
              </span>
            </div>
            <span className="max-w-[150px] truncate text-[10px] uppercase tracking-[0.18em] text-white/40">
              {ready ? title : "Abrir"}
            </span>
          </button>
        ) : (
          <div className="overflow-hidden rounded-[18px] border border-white/8 bg-[#0b0b0b]/96 shadow-[0_20px_60px_rgba(0,0,0,0.42)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
              <div>
                <p className="text-[9px] uppercase tracking-[0.28em] text-[#d55d49]">Player</p>
                <p className="mt-1 max-w-[180px] truncate text-xs text-white">
                  {ready ? title : "Conectando"}
                </p>
              </div>

              <button
                onClick={() => setMinimized(true)}
                className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-white/60"
              >
                Minimizar
              </button>
            </div>

            <div className="px-4 py-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => playerRef.current?.previousVideo()}
                  disabled={!ready}
                  className="flex-1 rounded-full border border-white/10 px-3 py-2.5 text-[10px] uppercase tracking-[0.22em] text-white disabled:opacity-40"
                >
                  Voltar
                </button>
                <button
                  onClick={togglePlayback}
                  disabled={!ready}
                  className="rounded-full bg-[#8B0000] px-4 py-2.5 text-[10px] uppercase tracking-[0.24em] text-white disabled:opacity-40"
                >
                  {playing ? "Pause" : "Play"}
                </button>
                <button
                  onClick={() => playerRef.current?.nextVideo()}
                  disabled={!ready}
                  className="flex-1 rounded-full border border-white/10 px-3 py-2.5 text-[10px] uppercase tracking-[0.22em] text-white disabled:opacity-40"
                >
                  Avancar
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                  {playing ? "Segue tocando minimizado" : "Pronto para tocar"}
                </span>
                <Link
                  href={CHANNEL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 px-3 py-2 text-[9px] uppercase tracking-[0.22em] text-white/65"
                >
                  Canal
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
