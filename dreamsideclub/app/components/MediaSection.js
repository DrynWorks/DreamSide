import Image from "next/image";
import Link from "next/link";

const cards = [
  {
    title: "Dreamside Club",
    label: "Destaque",
    text: "Espaco para capa, frame principal ou editorial.",
    img: "https://i.imgur.com/xmCAKrt.jpg",
    large: true,
  },
  {
    title: "Arte",
    label: "Visual",
    text: "Textura e composicao.",
    img: "https://i.imgur.com/F5oGi68.jpg",
  },
  {
    title: "Backstage",
    label: "Processo",
    text: "Preview e bastidor.",
    img: "https://i.imgur.com/d1GKPz3.jpg",
  },
];

export default function MediaSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#d55d49]">Media</p>
          <h2 className="mt-2 text-2xl font-semibold uppercase tracking-[-0.04em] text-white md:text-3xl">
            Galeria de apoio
          </h2>
        </div>
        <Link
          href="/media"
          className="w-fit rounded-full border border-white/10 px-4 py-2.5 text-[10px] uppercase tracking-[0.22em] text-white/65"
        >
          Ver tudo
        </Link>
      </div>

      <div className="grid gap-2 lg:grid-cols-[1.15fr_0.85fr]">
        {cards.map((item) => (
          <article
            key={item.title}
            className={`group relative overflow-hidden rounded-[18px] border border-white/8 bg-[#101010] ${item.large ? "min-h-[300px]" : "min-h-[148px]"}`}
          >
            <Image
              src={item.img}
              alt={item.title}
              fill
              unoptimized
              sizes={item.large ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 42vw"}
              className="object-cover opacity-64 transition-all duration-700 group-hover:scale-105 group-hover:opacity-86"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.1)_25%,rgba(0,0,0,0.78)_100%)]"></div>
            <div className="relative z-10 flex h-full flex-col justify-end p-4">
              <p className="text-[9px] uppercase tracking-[0.22em] text-[#d77766]">{item.label}</p>
              <h3 className="mt-2 text-lg text-white">{item.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#d6d0c8]/80">{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
