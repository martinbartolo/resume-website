import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { cn } from "~/lib/utils";

export function BackLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm font-medium transition-colors",
        className,
      )}
    >
      <ArrowLeft className="size-3.5" />
      <span>{children}</span>
    </Link>
  );
}
