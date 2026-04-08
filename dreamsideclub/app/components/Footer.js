import Link from "next/link";

const CHANNEL_URL = "https://www.youtube.com/@Dryn.k";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-6 border-t border-white/6">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_0.7fr_0.7fr_0.8fr]">
        <div>
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#d55d49]">DreamSide Club</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/48">
            Layout menor, base mais limpa e pronta para crescer junto com seu conteudo real.
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-white/30">Navegue</p>
          <div className="mt-3 flex flex-col gap-2">
            <Link href="/" className="text-sm text-white/58">Home</Link>
            <Link href="/shop" className="text-sm text-white/58">Shop</Link>
            <Link href="/media" className="text-sm text-white/58">Media</Link>
          </div>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-white/30">Conta</p>
          <div className="mt-3 flex flex-col gap-2">
            <Link href="/login" className="text-sm text-white/58">Login</Link>
            <Link href="/register" className="text-sm text-white/58">Cadastro</Link>
            <Link href="/community" className="text-sm text-white/58">Community</Link>
          </div>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-white/30">Canal</p>
          <div className="mt-3 flex flex-col gap-3">
            <Link
              href={CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 px-4 py-2 text-center text-[10px] uppercase tracking-[0.22em] text-white/66"
            >
              Abrir YouTube
            </Link>
            <a href="mailto:hello@dreamside.club" className="text-sm text-white/48">
              hello@dreamside.club
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/6 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-[10px] uppercase tracking-[0.22em] text-white/24 md:flex-row md:justify-between">
          <p>{year} DreamSide Club</p>
          <p>Base pronta para crescer com conteudo.</p>
        </div>
      </div>
    </footer>
  );
}
