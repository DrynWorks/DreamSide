import Image from "next/image";
import Link from "next/link";

const products = [
  { tag: "Camiseta", title: "Dream Vol.1", accent: "Preto", img: "https://i.imgur.com/9qCKpr1.jpg" },
  { tag: "Moletom", title: "Dream Vol.1", accent: "Cinza", img: "https://i.imgur.com/RabYoho.jpg" },
  { tag: "Acessorio", title: "Neck Piece", accent: "Metal", img: "https://i.imgur.com/ia85RJe.jpg" },
  { tag: "Bone", title: "Classic Cap", accent: "Vermelho", img: "https://i.imgur.com/6hbQrNu.jpg" },
];

export default function ShopSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#d55d49]">Shop</p>
          <h2 className="mt-2 text-2xl font-semibold uppercase tracking-[-0.04em] text-white md:text-3xl">
            Base de produtos
          </h2>
        </div>
        <p className="max-w-lg text-sm leading-relaxed text-white/45">
          Tudo menor e mais quieto para a roupa e as fotos reais terem mais presenca depois.
        </p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p, i) => (
          <Link
            key={i}
            href="/shop"
            className="group relative overflow-hidden rounded-[18px] border border-white/8 bg-[#111] aspect-[3/4] p-4"
          >
            <Image
              src={p.img}
              alt={p.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover opacity-70 transition-all duration-500 group-hover:scale-105 group-hover:opacity-88"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(0,0,0,0.84)_100%)]"></div>
            <div className="relative z-10 flex h-full flex-col justify-end">
              <p className="text-[9px] uppercase tracking-[0.22em] text-[#d77766]">{p.tag}</p>
              <p className="mt-2 text-lg text-white">{p.title}</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/38">{p.accent}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
