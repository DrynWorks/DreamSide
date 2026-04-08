import AuthForm from "../components/AuthForm";

export const metadata = {
  title: "Login",
  description: "Entre na sua conta do DreamSide Club.",
};

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <AuthForm mode="login" />
    </main>
  );
}
