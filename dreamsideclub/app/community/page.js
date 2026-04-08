import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MusicPlayer from "../components/MusicPlayer";

export const metadata = {
  title: "Community",
  description:
    "Acompanhe a comunidade DreamSide Club e os proximos movimentos da marca.",
};

const channels = [
  {
    title: "Drops limitados",
    text: "Avisos de lancamento, reposicoes curtas e links diretos para pedido.",
  },
  {
    title: "Preview de bastidor",
    text: "Processo criativo, provas, direcao visual e testes antes do publico ver.",
  },
  {
    title: "Colaboracoes futuras",
    text: "Espaco para artistas, makers e pessoas que conversam com a linguagem da marca.",
  },
];

export default function CommunityPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white">
      <Navbar />
      <section className="px-6 md:px-8 py-14 border-b border-[#1a1a1a]">
        <p className="text-[9px] tracking-[4px] uppercase text-[#8B0000] mb-4">Community</p>
        <h1 className="font-['Bebas_Neue'] text-5xl md:text-7xl tracking-[4px] leading-none mb-6">
          ENTRE NO
          <br />
          CIRCULO
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-[#a4a4a4] leading-relaxed">
          A comunidade DreamSide Club deve funcionar como uma lista viva de pessoas
          que acompanham a marca de perto. Menos ruido, mais proximidade com os proximos passos.
        </p>
      </section>

      <section className="px-6 md:px-8 py-12 grid gap-[2px] md:grid-cols-3">
        {channels.map((channel) => (
          <div key={channel.title} className="bg-[#101010] border border-[#1a1a1a] p-6">
            <h2 className="font-['Bebas_Neue'] text-3xl tracking-[2px] mb-4">{channel.title}</h2>
            <p className="text-sm text-[#949494] leading-relaxed">{channel.text}</p>
          </div>
        ))}
      </section>

      <section className="px-6 md:px-8 pb-14">
        <div className="border border-[#2a0f0f] bg-[#120707] p-8 md:p-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-[9px] tracking-[4px] uppercase text-[#8B0000] mb-3">Contato direto</p>
            <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl tracking-[3px]">hello@dreamside.club</h2>
          </div>
          <p className="text-[11px] tracking-[3px] uppercase text-[#b98e8e] max-w-sm">
            Use esse contato para collab, cobertura, preview ou interesse em pedido.
          </p>
        </div>
      </section>
      <Footer />
      <MusicPlayer />
    </main>
  );
}
