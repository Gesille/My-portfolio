import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
      <p className="font-serif text-8xl italic text-accent">404</p>
      <h1 className="mt-4 text-3xl font-semibold">This page doesn&apos;t exist</h1>
      <Link href="/" className="btn-primary mt-8">
        Back home
      </Link>
    </section>
  );
}
