import Navbar from "./Navbar";
import Footer from "./Footer";
import MusicPlayer from "./MusicPlayer";

export default function ComingSoon({ title, description }) {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white flex flex-col">
      <Navbar />
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <p className="text-[9px] tracking-[4px] uppercase text-[#8B0000] mb-4">Em breve</p>
        <h1 className="font-['Bebas_Neue'] text-6xl md:text-8xl tracking-[4px] text-white mb-6">{title}</h1>
        <div className="w-16 h-px bg-[#8B0000] mb-6"></div>
        <p className="text-[11px] tracking-[2px] uppercase text-[#666] max-w-md">{description}</p>
      </section>
      <Footer />
      <MusicPlayer />
    </main>
  );
}
