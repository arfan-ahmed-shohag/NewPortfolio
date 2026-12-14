import type { Metadata } from "next";
import BrandPanel from "@/components/auth/BrandPanel";
import LoginForm from "@/components/auth/LoginForm";
import Logo from "@/components/layout/Logo";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <BrandPanel />
      <main className="relative isolate flex min-h-dvh flex-col items-center justify-center px-5 py-10">
        <div aria-hidden className="brand-glow absolute inset-0 -z-10 lg:hidden" />
        <div className="mb-8 lg:hidden">
          <Logo />
        </div>
        <div className="panel w-full max-w-md p-6 sm:p-9">
          <h1 className="heading-page">Welcome back</h1>
          <p className="mt-1.5 mb-7 text-muted">
            Sign in to manage your portfolio.
          </p>
          <LoginForm />
        </div>
      </main>
    </div>
  );
}
