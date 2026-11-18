import type { Metadata } from "next";

import { BackLink } from "~/components/back-link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <article className="w-full space-y-4 pt-16">
      <h1 className="text-foreground text-3xl font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="text-muted-foreground text-base leading-relaxed">
        This page doesn&apos;t exist or has moved.
      </p>
      <BackLink href="/" className="pt-4">
        Back home
      </BackLink>
    </article>
  );
}
