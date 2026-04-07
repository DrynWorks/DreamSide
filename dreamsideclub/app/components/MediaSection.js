import Image from "next/image";
import Link from "next/link";

export default function MediaSection() {
  return (
    <section className="px-6 md:px-8 py-10 pt-0">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="font-['Bebas_Neue'] text-3xl tracking-[3px] text-white">MEDIA</h2>
        <div className="flex-1 h-px bg-[#1a1a1a]"></div>
        <Link href="/media" className="text-[9px] tracking-[2px] uppercase text-[#8B0000] hover:text-white transition-colors">Ver tudo →</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px]">
        {/* Card grande */}
        <div className="relative bg-[#111] h-[240px] flex items-end p-6 cursor-pointer overflow-hidden group">
          <Image
            src="https://i.imgur.com/xmCAKrt.jpg"
            alt="A cultura que a gente vive"
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          <div className="relative z-10">
            <p className="text-[8px] tracking-[3px] uppercase text-[#8B0000] mb-2">Destaque</p>
            <h3 className="font-['Bebas_Neue'] text-3xl text-white leading-tight">DREAMSIDE<br />CLUB</h3>
          </div>
        </div>

        {/* Dois cards menores */}
        <div className="grid grid-rows-2 gap-[2px]">
          {[
            { title: "Arte", img: "https://i.imgur.com/F5oGi68.jpg" },
            { title: "Arte", img: "https://i.imgur.com/d1GKPz3.jpg" },
          ].map((item, i) => (
            <div key={i} className="relative bg-[#111] flex items-end p-4 cursor-pointer overflow-hidden group min-h-[118px]">
              <Image
                src={item.img}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <p className="relative z-10 text-[11px] text-[#ccc]">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
