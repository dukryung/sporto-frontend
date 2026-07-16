"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import type { Sport } from "@/types";

interface SportTabsProps {
  sports: Sport[];
  className?: string;
}

/**
 * In-page sport switcher for the odds board (home + /sports/[sportSlug]).
 * Separate from layout/nav-tabs.tsx, which is the header's desktop-only nav.
 */
export function SportTabs({ sports, className }: SportTabsProps) {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "전체" },
    ...sports.map((sport) => ({ href: `/sports/${sport.slug}`, label: sport.name })),
  ];

  return (
    <nav className={cn("flex items-center gap-1 overflow-x-auto", className)}>
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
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
