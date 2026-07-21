"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import type { Sport } from "@/types";

interface NavTabsProps {
  sports: Sport[];
}

const extraLinks = [
  { href: "/live", label: "라이브" },
  { href: "/promotions", label: "프로모션" },
];

export function NavTabs({ sports }: NavTabsProps) {
  const pathname = usePathname();

  const links = [
    ...sports.map((sport) => ({ href: `/sports/${sport.slug}`, label: sport.name })),
    ...extraLinks,
  ];

  return (
    <nav className="flex items-center gap-1 overflow-x-auto">
      {links.map((link) => {
        const active = pathname === link.href;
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
