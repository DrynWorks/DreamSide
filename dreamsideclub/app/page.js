import Link from "next/link";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShopSection from "./components/ShopSection";
import MediaSection from "./components/MediaSection";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";

const highlights = [
  "Player minimizavel com playback continuo",
  "Login e cadastro funcionando em SQLite",
  "Visual menor e mais minimalista",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070707] text-white">
      <Navbar />

      <div className="overflow-hidden border-b border-white/6 bg-[#111] py-2 whitespace-nowrap">
        <span className="inline-block animate-marquee text-[9px] tracking-[0.28em] uppercase text-white/70">
          DREAMSIDE CLUB &nbsp;&nbsp;&nbsp; BASE ENXUTA &nbsp;&nbsp;&nbsp; PLAYER NO YOUTUBE &nbsp;&nbsp;&nbsp; LOGIN E CADASTRO PRONTOS &nbsp;&nbsp;&nbsp;
        </span>
      </div>

      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-2 md:grid-cols-3">
          {highlights.map((item) => (
            <div key={item} className="rounded-[16px] border border-white/8 bg-white/[0.02] p-4">
              <p className="text-sm leading-relaxed text-white/55">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <ShopSection />
      <MediaSection />

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="rounded-[18px] border border-white/8 bg-white/[0.02] p-5 sm:p-6">
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#d55d49]">Proximo passo</p>
          <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <p className="max-w-2xl text-sm leading-relaxed text-[#d5cdc4]">
              Quando voce comecar a colocar conteudo real, a ideia e que ele ganhe o foco.
              Agora a base visual ja esta mais baixa, mais limpa e mais pronta para isso.
            </p>
            <Link
              href="/register"
              className="w-fit rounded-full border border-white/10 px-4 py-3 text-[10px] uppercase tracking-[0.22em] text-white/68"
            >
              Criar primeira conta
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MusicPlayer />
    </main>
  );
}
