import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";
import Logo from "@/components/layout/Logo";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-8 px-5 py-12">
      <Logo />
      <div className="panel p-6">
        <h1 className="mb-5 text-xl font-semibold">Sign in</h1>
        <LoginForm />
      </div>
    </main>
  );
}
