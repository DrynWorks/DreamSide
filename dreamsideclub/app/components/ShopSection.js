import Image from "next/image";
import Link from "next/link";

const products = [
  { tag: "Camiseta", title: "Dream Vol.1", img: "https://i.imgur.com/9qCKpr1.jpg" },
  { tag: "Moletom", title: "Dream Vol.1", img: "https://i.imgur.com/RabYoho.jpg" },
  { tag: "Acessório", title: "Dream Vol.1", img: "https://i.imgur.com/ia85RJe.jpg" },
  { tag: "Boné", title: "Dream Vol.1", img: "https://i.imgur.com/6hbQrNu.jpg" },
];

export default function ShopSection() {
  return (
    <section className="px-6 md:px-8 py-10">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="font-['Bebas_Neue'] text-3xl tracking-[3px] text-white">SHOP</h2>
        <div className="flex-1 h-px bg-[#1a1a1a]"></div>
        <Link href="/shop" className="text-[9px] tracking-[2px] uppercase text-[#8B0000] hover:text-white transition-colors">Ver tudo →</Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-[2px]">
        {products.map((p, i) => (
          <Link key={i} href="/shop" className="relative bg-[#111] aspect-[3/4] flex flex-col justify-end p-4 cursor-pointer group overflow-hidden">
            <Image
              src={p.img}
              alt={p.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute inset-0 bg-[#8B0000] opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <p className="relative z-10 text-[8px] tracking-[2px] uppercase text-[#8B0000] mb-1">{p.tag}</p>
            <p className="relative z-10 text-[11px] font-medium text-white">{p.title}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
