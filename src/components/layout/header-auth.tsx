"use client";

import Link from "next/link";
import { Wallet } from "lucide-react";

import { useMockSession } from "@/hooks/useMockSession";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";

export function HeaderAuth() {
  const { user, isLoggedIn, logout } = useMockSession();

  if (!isLoggedIn || !user) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/login" className={buttonVariants({ variant: "ghost", size: "sm" })}>
          로그인
        </Link>
        <Link href="/signup" className={buttonVariants({ size: "sm" })}>
          회원가입
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link href="/mypage">
        <Badge variant="secondary" className="gap-1.5 py-1.5">
          <Wallet className="size-3.5" />
          {user.balance.toLocaleString()}원
        </Badge>
      </Link>
      <Button variant="ghost" size="sm" onClick={logout}>
        로그아웃
      </Button>
    </div>
  );
}
