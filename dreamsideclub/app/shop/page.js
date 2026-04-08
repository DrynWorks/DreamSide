import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MusicPlayer from "../components/MusicPlayer";

const products = [
  { tag: "Camiseta", title: "Dream Vol.1 | Preta", price: "R$ 129,00", img: "https://i.imgur.com/9qCKpr1.jpg" },
  { tag: "Moletom", title: "Dream Vol.1 | Cinza", price: "R$ 249,00", img: "https://i.imgur.com/RabYoho.jpg" },
  { tag: "Acessorio", title: "Colar Dream", price: "R$ 79,00", img: "https://i.imgur.com/ia85RJe.jpg" },
  { tag: "Bone", title: "Dream Classic", price: "R$ 99,00", img: "https://i.imgur.com/6hbQrNu.jpg" },
  { tag: "Camiseta", title: "Dream Vol.2 | Branca", price: "R$ 129,00", img: "https://i.imgur.com/ymBgr04.jpg" },
  { tag: "Moletom", title: "Dream Oversized", price: "R$ 289,00", img: "https://i.imgur.com/XzlBwhd.jpg" },
  { tag: "Camiseta", title: "Dream Art Edition", price: "R$ 149,00", img: "https://i.imgur.com/TMuP0wT.jpg" },
  { tag: "Acessorio", title: "Bolsa Dream", price: "R$ 189,00", img: "https://i.imgur.com/w0nEkHP.jpg" },
];

export const metadata = {
  title: "Shop",
  description: "Drop 001 do DreamSide Club com pecas conceituais e contato direto para pedido.",
};

export default function ShopPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white">
      <Navbar />
      <section className="px-6 md:px-8 py-10">
        <div className="flex items-center gap-4 mb-6">
          <h1 className="font-['Bebas_Neue'] text-4xl tracking-[3px] text-white">SHOP</h1>
          <div className="flex-1 h-px bg-[#1a1a1a]"></div>
          <span className="text-[9px] tracking-[2px] uppercase text-[#8B0000]">{products.length} items</span>
        </div>

        <p className="text-[11px] tracking-[2px] uppercase text-[#666] mb-8 max-w-xl">
          Drop 001 | Dreamside Club. Pecas limitadas. Clique para pedir.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[2px]">
          {products.map((p, i) => (
            <a
              key={i}
              href={`mailto:pedidos@dreamside.club?subject=Pedido: ${p.title}`}
              className="relative bg-[#111] aspect-[3/4] flex flex-col justify-end p-4 cursor-pointer group overflow-hidden"
            >
              <Image
                src={p.img}
                alt={p.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
              <div className="absolute inset-0 bg-[#8B0000] opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <p className="relative z-10 text-[8px] tracking-[2px] uppercase text-[#8B0000] mb-1">{p.tag}</p>
              <p className="relative z-10 text-[12px] font-medium text-white mb-1">{p.title}</p>
              <p className="relative z-10 text-[10px] tracking-[1px] text-[#ccc]">{p.price}</p>
              <p className="relative z-10 text-[8px] tracking-[2px] uppercase text-[#8B0000] mt-2 opacity-0 group-hover:opacity-100 transition-opacity">Pedir -&gt;</p>
            </a>
          ))}
        </div>
      </section>
      <Footer />
      <MusicPlayer />
    </main>
  );
}
