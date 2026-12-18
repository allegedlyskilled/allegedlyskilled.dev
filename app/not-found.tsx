import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="missing">
      <h1>This page doesn&apos;t exist</h1>
      <p>
        Nothing alleged about it. <Link href="/">See the tools</Link>
      </p>
    </main>
  );
}
