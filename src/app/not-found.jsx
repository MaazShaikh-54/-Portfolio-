import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center gap-4 text-center">
      <p className="font-hand text-6xl text-brand">404</p>
      <h1 className="text-xl font-semibold">This page doesn&apos;t exist.</h1>
      <Link href="/" className="rounded-md border border-line px-4 py-2 transition-colors hover:bg-white/10">
        Back to home
      </Link>
    </main>
  );
}
