import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-32 text-center sm:px-8 sm:pt-36">
      <p className="text-7xl font-black text-scribe-blue">404</p>
      <h1 className="mt-4 text-3xl font-extrabold text-scribe-ink">Cette page n'existe pas</h1>
      <p className="mx-auto mt-3 max-w-md text-scribe-muted">
        La page que vous cherchez a peut-être été déplacée ou supprimée.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/fr" className="button-primary">Retour à l'accueil</Link>
        <Link href="/fr/blog" className="button-secondary">Voir le blog</Link>
      </div>
    </main>
  );
}
