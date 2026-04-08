import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MusicPlayer from "../components/MusicPlayer";

export const metadata = {
  title: "About",
  description:
    "Conheca a visao, o manifesto e a identidade do DreamSide Club.",
};

const pillars = [
  {
    title: "Streetwear com conceito",
    text: "Cada drop nasce de uma direcao visual clara, com linguagem de editorial, musica e rua.",
  },
  {
    title: "Comunidade antes de hype",
    text: "A marca quer criar pertencimento, nao so produto. A roupa e o ponto de encontro.",
  },
  {
    title: "Estetica de contraste",
    text: "Texturas escuras, vermelho profundo e energia de bastidor definem o universo DreamSide.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white">
      <Navbar />
      <section className="px-6 md:px-8 py-14 border-b border-[#1a1a1a]">
        <p className="text-[9px] tracking-[4px] uppercase text-[#8B0000] mb-4">Manifesto</p>
        <div className="max-w-4xl grid gap-8 md:grid-cols-[1.2fr_0.8fr] items-end">
          <div>
            <h1 className="font-['Bebas_Neue'] text-6xl md:text-8xl leading-[0.9] tracking-[4px]">
              SOBRE A
              <br />
              DREAMSIDE
            </h1>
            <p className="mt-6 text-sm md:text-base text-[#b5b5b5] max-w-2xl leading-relaxed">
              DreamSide Club e uma marca em construcao entre moda, arte e atmosfera.
              A proposta e vestir quem gosta de narrativa, textura, imagem forte e cultura que nasce do lado de dentro.
            </p>
          </div>
          <p className="text-[11px] tracking-[3px] uppercase text-[#666] max-w-sm">
            Nao e so um drop. E um estado visual.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-8 py-12 grid gap-[2px] md:grid-cols-3">
        {pillars.map((pillar) => (
          <article key={pillar.title} className="bg-[#101010] border border-[#1a1a1a] p-6">
            <p className="text-[8px] tracking-[3px] uppercase text-[#8B0000] mb-3">Pilar</p>
            <h2 className="font-['Bebas_Neue'] text-3xl tracking-[2px] mb-4">{pillar.title}</h2>
            <p className="text-sm text-[#9c9c9c] leading-relaxed">{pillar.text}</p>
          </article>
        ))}
      </section>

      <section className="px-6 md:px-8 pb-14">
        <div className="border border-[#1a1a1a] bg-[linear-gradient(135deg,#130000,#0a0a0a_55%,#111)] p-8 md:p-10">
          <p className="text-[9px] tracking-[4px] uppercase text-[#8B0000] mb-4">Essencia</p>
          <p className="max-w-3xl text-base md:text-lg text-[#d7d2cb] leading-relaxed">
            O DreamSide Club mistura peso visual, silhueta urbana e imaginario de musica,
            backstage e editorial. A ideia e lancar colecoes pequenas, imagem consistente
            e uma comunidade que acompanhe cada fase da marca.
          </p>
        </div>
      </section>
      <Footer />
      <MusicPlayer />
    </main>
  );
}
