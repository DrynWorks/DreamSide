import AuthForm from "../components/AuthForm";

export const metadata = {
  title: "Cadastro",
  description: "Crie sua conta no DreamSide Club.",
};

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <AuthForm mode="register" />
    </main>
  );
}
