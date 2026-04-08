import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MusicPlayer from "../components/MusicPlayer";

const artworks = [
  { title: "Dreamside Club", tag: "Destaque", img: "https://i.imgur.com/xmCAKrt.jpg" },
  { title: "Arte 02", tag: "Arte", img: "https://i.imgur.com/F5oGi68.jpg" },
  { title: "Arte 03", tag: "Arte", img: "https://i.imgur.com/d1GKPz3.jpg" },
  { title: "Arte 04", tag: "Arte", img: "https://i.imgur.com/IFk5Bks.jpg" },
  { title: "Arte 05", tag: "Arte", img: "https://i.imgur.com/Vsa7QdI.jpg" },
  { title: "Arte 06", tag: "Arte", img: "https://i.imgur.com/INBapL5.jpg" },
  { title: "Arte 07", tag: "Arte", img: "https://i.imgur.com/LelYNh1.jpg" },
  { title: "Arte 08", tag: "Arte", img: "https://i.imgur.com/Uj53SG7.jpg" },
  { title: "Arte 09", tag: "Arte", img: "https://i.imgur.com/TySzDEx.jpg" },
];

export const metadata = {
  title: "Media",
  description: "Galeria visual do DreamSide Club com arte, imagens e atmosfera da marca.",
};

export default function MediaPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white">
      <Navbar />
      <section className="px-6 md:px-8 py-10">
        <div className="flex items-center gap-4 mb-6">
          <h1 className="font-['Bebas_Neue'] text-4xl tracking-[3px] text-white">MEDIA</h1>
          <div className="flex-1 h-px bg-[#1a1a1a]"></div>
          <span className="text-[9px] tracking-[2px] uppercase text-[#8B0000]">{artworks.length} pecas</span>
        </div>

        <p className="text-[11px] tracking-[2px] uppercase text-[#666] mb-8 max-w-xl">
          Galeria de arte, bastidores e cultura do Dreamside Club.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px]">
          {artworks.map((a, i) => (
            <div
              key={i}
              className={`relative bg-[#111] cursor-pointer group overflow-hidden ${i === 0 ? "md:col-span-2 md:row-span-2 h-[400px] md:h-auto" : "h-[240px]"}`}
            >
              <Image
                src={a.img}
                alt={a.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-4 z-10">
                <p className="text-[8px] tracking-[3px] uppercase text-[#8B0000] mb-1">{a.tag}</p>
                <p className="text-[12px] text-white">{a.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
      <MusicPlayer />
    </main>
  );
}
