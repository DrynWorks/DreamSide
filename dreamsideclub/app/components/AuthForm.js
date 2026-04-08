"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AuthForm({ mode = "login" }) {
  const router = useRouter();
  const isRegister = mode === "register";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    };

    const response = await fetch(`/api/auth/${isRegister ? "register" : "login"}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error || "Erro ao enviar.");
      setLoading(false);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <div className="w-full max-w-md rounded-[20px] border border-white/8 bg-white/[0.02] p-6">
      <p className="text-[10px] uppercase tracking-[0.32em] text-[#d55d49]">
        {isRegister ? "Cadastro" : "Login"}
      </p>
      <h1 className="mt-3 text-2xl font-semibold text-white">
        {isRegister ? "Criar conta" : "Entrar"}
      </h1>
      <p className="mt-2 text-sm text-white/48">
        {isRegister
          ? "Base pronta para usuarios, pedidos e area logada."
          : "Entre para continuar quando a parte privada do site crescer."}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {isRegister && (
          <label className="block">
            <span className="mb-2 block text-[10px] uppercase tracking-[0.24em] text-white/42">Nome</span>
            <input
              name="name"
              type="text"
              required
              className="w-full rounded-[14px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#8B0000]"
              placeholder="Seu nome"
            />
          </label>
        )}

        <label className="block">
          <span className="mb-2 block text-[10px] uppercase tracking-[0.24em] text-white/42">Email</span>
          <input
            name="email"
            type="email"
            required
            className="w-full rounded-[14px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#8B0000]"
            placeholder="voce@email.com"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-[10px] uppercase tracking-[0.24em] text-white/42">Senha</span>
          <input
            name="password"
            type="password"
            required
            minLength={6}
            className="w-full rounded-[14px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-[#8B0000]"
            placeholder="Minimo 6 caracteres"
          />
        </label>

        {error ? <p className="text-sm text-[#ff8f80]">{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[#8B0000] px-5 py-3 text-[11px] uppercase tracking-[0.3em] text-white disabled:opacity-50"
        >
          {loading ? "Enviando" : isRegister ? "Criar conta" : "Entrar"}
        </button>
      </form>

      <p className="mt-5 text-sm text-white/45">
        {isRegister ? "Ja tem conta?" : "Ainda nao tem conta?"}{" "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="text-white underline underline-offset-4"
        >
          {isRegister ? "Fazer login" : "Criar conta"}
        </Link>
      </p>
    </div>
  );
}
