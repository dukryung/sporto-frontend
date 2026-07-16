import Link from "next/link";
import { Wallet } from "lucide-react";

import { getSports, getCurrentUser } from "@/lib/data";
import { NavTabs } from "@/components/layout/nav-tabs";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Badge } from "@/components/ui/badge";

export async function Header() {
  const [sports, user] = await Promise.all([getSports(), getCurrentUser()]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
        <MobileNav sports={sports} />

        <Link href="/" className="shrink-0 text-lg font-bold tracking-tight">
          SPORTO
        </Link>

        <div className="hidden md:block">
          <NavTabs sports={sports} />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Link href="/mypage">
            <Badge variant="secondary" className="gap-1.5 py-1.5">
              <Wallet className="size-3.5" />
              {user.balance.toLocaleString()}원
            </Badge>
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
