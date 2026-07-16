"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { Sport } from "@/types";

interface MobileNavProps {
  sports: Sport[];
}

const extraLinks = [
  { href: "/live", label: "라이브" },
  { href: "/promotions", label: "프로모션" },
  { href: "/mypage", label: "마이페이지" },
];

export function MobileNav({ sports }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  const links = [
    ...sports.map((sport) => ({ href: `/sports/${sport.slug}`, label: sport.name })),
    ...extraLinks,
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <Button
        variant="ghost"
        size="icon"
        aria-label="메뉴 열기"
        onClick={() => setOpen(true)}
        className="md:hidden"
      >
        <Menu className="size-4" />
      </Button>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>SPORTO</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
