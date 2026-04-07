import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative h-[480px] md:h-[560px] flex items-end px-8 pb-12 border-b-2 border-[#8B0000] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0000] via-[#0a0a0a] to-black"></div>

      {/* Logo de fundo sutil */}
      <div className="absolute right-[-80px] top-1/2 -translate-y-1/2 opacity-[0.08] pointer-events-none">
        <Image src="/logo.png" alt="" width={600} height={600} className="object-contain" />
      </div>

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg,transparent,transparent 39px,#222 39px,#222 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,#222 39px,#222 40px)",
        }}
      ></div>

      {/* Brilho vermelho */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#8B0000] opacity-10 rounded-full blur-[120px]"></div>

      {/* Conteúdo */}
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-end md:justify-between w-full gap-6">
        <div>
          <p className="text-[9px] tracking-[4px] uppercase text-[#8B0000] mb-3">
            Temporada 01 — Drop 001
          </p>
          <h1 className="font-['Bebas_Neue'] text-[80px] md:text-[120px] leading-[0.85] tracking-wider text-white mb-4">
            DREAM
            <br />
            <span className="text-[#8B0000]">SIDE</span>
          </h1>
          <p className="text-[11px] tracking-[3px] uppercase text-[#777] max-w-sm">
            Viva o lado que você sonha. Streetwear, arte e cultura de dentro pra fora.
          </p>
        </div>

        <div className="flex flex-col gap-3 items-start md:items-end">
          <Link
            href="/shop"
            className="bg-[#8B0000] text-white text-[9px] tracking-[3px] uppercase px-8 py-4 hover:bg-[#a00000] transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_#000]"
          >
            Ver Coleção →
          </Link>
          <Link
            href="/about"
            className="bg-transparent text-white text-[9px] tracking-[3px] uppercase px-8 py-4 border border-[#2a2a2a] hover:border-[#8B0000] hover:text-[#8B0000] transition-colors"
          >
            Sobre a Marca
          </Link>
        </div>
      </div>
    </div>
  );
}
