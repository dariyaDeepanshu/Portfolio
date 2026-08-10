import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        404
      </p>
      <h1 className="font-display mt-4 text-3xl font-semibold sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <Link
        href="/"
        className="mt-8 rounded-xl bg-accent-solid px-5 py-3 text-sm font-medium text-white"
      >
        Back to home
      </Link>
    </div>
  );
}
