"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { useMockSession } from "@/hooks/useMockSession";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/mypage", label: "내 지갑" },
  { href: "/mypage/bets", label: "베팅 내역" },
  { href: "/mypage/transactions", label: "거래 내역" },
];

function subscribeNever() {
  return () => {};
}

export default function MypageLayout({ children }: { children: React.ReactNode }) {
  const { isLoggedIn } = useMockSession();
  const router = useRouter();
  const pathname = usePathname();

  // useMockSession()의 getServerSnapshot은 항상 false를 반환하므로, 하드
  // 네비게이션 직후 첫 커밋에서는 실제 localStorage 값과 무관하게
  // isLoggedIn=false로 렌더된다. useSyncExternalStore가 실제 클라이언트
  // 값으로 재동기화되기 전에 리다이렉트가 발동하지 않도록, 마운트 이후
  // 한 틱 뒤로 판단을 미룬다.
  const hasMounted = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (hasMounted && !isLoggedIn) {
      router.replace("/login");
    }
  }, [hasMounted, isLoggedIn, router]);

  if (!hasMounted || !isLoggedIn) {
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
