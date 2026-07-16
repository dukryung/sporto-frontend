"use client";

import { useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { Promotion } from "@/types";

interface BannerCarouselProps {
  promotions: Promotion[];
  intervalMs?: number;
}

export function BannerCarousel({ promotions, intervalMs = 5000 }: BannerCarouselProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (promotions.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % promotions.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [promotions.length, intervalMs]);

  if (promotions.length === 0) return null;

  const goTo = (nextIndex: number) => {
    setIndex((nextIndex + promotions.length) % promotions.length);
  };

  return (
    <div className="relative overflow-hidden rounded-xl">
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {promotions.map((promotion) => (
          <div key={promotion.id} className="w-full shrink-0">
            <div
              className="flex min-h-40 flex-col justify-center gap-2 bg-linear-to-br from-primary to-primary/60 px-6 py-8 text-primary-foreground sm:px-10"
              style={
                promotion.imageUrl
                  ? {
                      backgroundImage: `url(${promotion.imageUrl})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }
                  : undefined
              }
            >
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{promotion.title}</h2>
              <p className="text-sm text-primary-foreground/90 sm:text-base">
                {promotion.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {promotions.length > 1 && (
        <>
          <Button
            type="button"
            variant="secondary"
            size="icon-sm"
            aria-label="이전 배너"
            className="absolute top-1/2 left-2 -translate-y-1/2"
            onClick={() => goTo(index - 1)}
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="icon-sm"
            aria-label="다음 배너"
            className="absolute top-1/2 right-2 -translate-y-1/2"
            onClick={() => goTo(index + 1)}
          >
            <ChevronRightIcon />
          </Button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {promotions.map((promotion, dotIndex) => (
              <button
                key={promotion.id}
                type="button"
                aria-label={`${dotIndex + 1}번째 배너로 이동`}
                onClick={() => goTo(dotIndex)}
                className={cn(
                  "size-1.5 rounded-full transition-colors",
                  dotIndex === index ? "bg-primary-foreground" : "bg-primary-foreground/40",
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
