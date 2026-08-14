import Link from "next/link";
import { KineticText } from "@/components/kinetic-text";
import { Magnetic } from "@/components/magnetic";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        404
      </p>
      <h1 className="font-display gradient-text mt-4 text-[clamp(2rem,7vw,4.5rem)] font-semibold leading-[1.05]">
        <KineticText text="This page doesn't exist." />
      </h1>
      <Magnetic className="mt-8">
        <Link
          href="/"
          data-cursor="link"
          className="inline-flex rounded-xl bg-accent-solid px-5 py-3 text-sm font-medium text-white"
        >
          Back to home
        </Link>
      </Magnetic>
    </div>
  );
}
