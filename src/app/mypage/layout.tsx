"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { useMockSession } from "@/hooks/useMockSession";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/mypage", label: "내 지갑" },
  { href: "/mypage/bets", label: "베팅 내역" },
  { href: "/mypage/transactions", label: "거래 내역" },
];

export default function MypageLayout({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = useMockSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/login");
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="font-heading text-xl font-semibold">마이페이지</h1>

      <nav className="mt-4 flex items-center gap-1 border-b border-border">
        {TABS.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "border-b-2 px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6">{children}</div>
    </div>
  );
}
