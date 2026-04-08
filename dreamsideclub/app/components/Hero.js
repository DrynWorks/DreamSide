import Link from "next/link";

const metrics = [
  { label: "Mood", value: "Noturno" },
  { label: "Forma", value: "Limpa" },
  { label: "Base", value: "Em construcao" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,0,0,0.2),transparent_24%),linear-gradient(180deg,#080808_0%,#0a0a0a_100%)]"></div>
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-[#d55d49]">
              Temporada 01 | Base visual
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold uppercase leading-[0.96] tracking-[-0.05em] text-white sm:text-5xl md:text-6xl">
              DreamSide
              <br />
              mais contido,
              <br />
              mais vivo.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/52">
              A ideia agora e segurar escala, baixar ruido visual e deixar espaco
              para o conteudo real entrar sem competir com o layout.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/shop"
                className="rounded-full bg-[#8B0000] px-5 py-3 text-[10px] uppercase tracking-[0.24em] text-white"
              >
                Ver drop
              </Link>
              <Link
                href="/register"
                className="rounded-full border border-white/10 px-5 py-3 text-[10px] uppercase tracking-[0.24em] text-white/72"
              >
                Criar conta
              </Link>
            </div>
          </div>

          <div className="grid gap-2.5">
            <div className="rounded-[18px] border border-white/8 bg-white/[0.02] p-5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-white/36">Direcao</p>
              <p className="mt-3 text-sm leading-relaxed text-[#d8d0c7]">
                Menos fonte gigante, menos bloco pesado. O foco agora passa a ser o que voce publicar.
              </p>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-[16px] border border-white/8 bg-white/[0.02] p-4">
                  <p className="text-[9px] uppercase tracking-[0.22em] text-white/32">{metric.label}</p>
                  <p className="mt-3 text-sm text-white">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
