import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] mt-10">
      <div className="px-6 md:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <h3 className="font-['Bebas_Neue'] text-2xl tracking-[4px] text-white mb-3">DREAMSIDE</h3>
          <p className="text-[10px] tracking-[1px] text-[#555] leading-relaxed">
            Streetwear, arte e cultura. De dentro pra fora.
          </p>
        </div>

        <div>
          <p className="text-[9px] tracking-[3px] uppercase text-[#8B0000] mb-3">Navegue</p>
          <ul className="flex flex-col gap-2">
            {[
              { label: "Shop", href: "/shop" },
              { label: "Media", href: "/media" },
              { label: "Blog", href: "/blog" },
            ].map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-[10px] tracking-[2px] uppercase text-[#666] hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[9px] tracking-[3px] uppercase text-[#8B0000] mb-3">Marca</p>
          <ul className="flex flex-col gap-2">
            {[
              { label: "About", href: "/about" },
              { label: "Community", href: "/community" },
            ].map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-[10px] tracking-[2px] uppercase text-[#666] hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[9px] tracking-[3px] uppercase text-[#8B0000] mb-3">Social</p>
          <ul className="flex flex-col gap-2">
            {["Instagram", "TikTok", "YouTube"].map((s) => (
              <li key={s}>
                <a href="#" className="text-[10px] tracking-[2px] uppercase text-[#666] hover:text-white transition-colors">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#1a1a1a] px-6 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="text-[9px] tracking-[2px] uppercase text-[#333]">
          © 2025 DreamSide Club. Todos os direitos reservados.
        </p>
        <p className="text-[9px] tracking-[2px] uppercase text-[#333]">Feito com ♥ no lado de dentro</p>
      </div>
    </footer>
  );
}
