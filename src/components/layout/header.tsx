import Link from "next/link";

import { getSports } from "@/lib/data";
import { NavTabs } from "@/components/layout/nav-tabs";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { HeaderAuth } from "@/components/layout/header-auth";

export async function Header() {
  const sports = await getSports();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
        <MobileNav sports={sports} />

        <Link
          href="/"
          className="shrink-0 bg-linear-to-r from-primary to-foreground bg-clip-text text-xl font-extrabold tracking-tighter text-transparent"
        >
          SPORTO
        </Link>

        <div className="hidden md:block">
          <NavTabs sports={sports} />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <HeaderAuth />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
