import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MusicPlayer from "../components/MusicPlayer";

export const metadata = {
  title: "Blog",
  description:
    "Entradas editoriais do DreamSide Club com bastidores, processo criativo e referencias.",
};

const posts = [
  {
    category: "Bastidor",
    title: "Como nasce um drop pequeno com cara de editorial",
    excerpt:
      "Notas sobre textura, referencia visual, prova de modelagem e direcao de imagem antes do lancamento.",
  },
  {
    category: "Referencia",
    title: "O que inspira a atmosfera do DreamSide Club",
    excerpt:
      "Musica, noite, concreto, vermelho profundo e imagens que parecem memoria de filme.",
  },
  {
    category: "Processo",
    title: "Da ideia ao feed: construindo linguagem de marca",
    excerpt:
      "Uma marca forte nao aparece pronta. Ela se repete, ganha forma e vira assinatura.",
  },
];

export default function BlogPage() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-white">
      <Navbar />
      <section className="px-6 md:px-8 py-14">
        <div className="flex items-center gap-4 mb-6">
          <h1 className="font-['Bebas_Neue'] text-5xl md:text-7xl tracking-[4px] text-white">BLOG</h1>
          <div className="flex-1 h-px bg-[#1a1a1a]"></div>
          <span className="text-[9px] tracking-[2px] uppercase text-[#8B0000]">Editorial Notes</span>
        </div>
        <p className="text-sm text-[#9f9f9f] max-w-2xl leading-relaxed">
          O blog ainda esta no primeiro ciclo, mas a estrutura ja aponta o tom:
          mais bastidor, menos press release; mais linguagem, menos volume.
        </p>
      </section>

      <section className="px-6 md:px-8 pb-14 grid gap-[2px] md:grid-cols-3">
        {posts.map((post, index) => (
          <article key={post.title} className="border border-[#1a1a1a] bg-[#101010] p-6 min-h-[260px] flex flex-col">
            <p className="text-[8px] tracking-[3px] uppercase text-[#8B0000] mb-4">
              0{index + 1} | {post.category}
            </p>
            <h2 className="font-['Bebas_Neue'] text-3xl tracking-[2px] leading-none mb-4">
              {post.title}
            </h2>
            <p className="text-sm text-[#979797] leading-relaxed flex-1">{post.excerpt}</p>
            <span className="mt-6 text-[9px] tracking-[3px] uppercase text-white/70">Em desenvolvimento</span>
          </article>
        ))}
      </section>
      <Footer />
      <MusicPlayer />
    </main>
  );
}
