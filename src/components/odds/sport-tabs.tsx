"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import type { Sport } from "@/types";

interface SportTabsProps {
  sports: Sport[];
}

/**
 * In-page sport switcher for the odds board (home <-> /sports/[slug]).
 * Complements the header's NavTabs, which is hidden below the md breakpoint.
 */
export function SportTabs({ sports }: SportTabsProps) {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "전체" },
    ...sports.map((sport) => ({ href: `/sports/${sport.slug}`, label: sport.name })),
  ];

  return (
    <nav className="flex items-center gap-1 overflow-x-auto border-b border-border pb-2">
      {links.map((link) => {
        const active = link.href === pathname;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "shrink-0 rounded-md px-3 py-1.5 text-sm font-semibold transition-colors",
              active
                ? "bg-primary text-primary-foreground shadow-[0_0_10px_color-mix(in_oklch,var(--primary),transparent_60%)]"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
