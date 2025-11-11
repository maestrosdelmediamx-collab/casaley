"use client";

import { useEffect, useRef, useState } from 'react';
import { cn } from "@/lib/utils";
import * as LucideIcons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface TimelineProps {
  children: React.ReactNode;
}

export function Timeline({ children }: TimelineProps) {
  return (
    <div className="relative">
      <div
        className="absolute left-1/2 top-4 hidden h-full w-0.5 -translate-x-1/2 bg-border md:block"
        aria-hidden="true"
      ></div>
      <div className="space-y-8 md:space-y-0 md:gap-y-10 grid">
        {children}
      </div>
    </div>
  );
}

interface TimelineItemProps {
  iconName: keyof typeof LucideIcons;
  title: string;
  description: string;
  index: number;
}

export function TimelineItem({ iconName, title, description, index }: TimelineItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(ref.current);
      }
    };
  }, []);
  
  const Icon = LucideIcons[iconName] as LucideIcon;
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'both' }}
      className={cn(
        "transition-opacity duration-500",
        isVisible ? "opacity-100" : "opacity-0"
      )}
    >
      <div className={cn(
          "md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-x-12",
          "relative flex items-center gap-x-4",
        )}>
        <div
          className={cn(
            "w-full p-4 rounded-lg border bg-card",
            isEven ? "md:order-1 md:text-right" : "md:order-3 md:text-left"
          )}
        >
          <h4 className="text-xl font-semibold">{title}</h4>
          <p className="mt-1 text-muted-foreground">{description}</p>
        </div>

        <div
          className={cn(
            "z-10 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shrink-0",
            "md:order-2"
          )}
        >
          {Icon ? <Icon className="h-8 w-8" /> : null}
        </div>
      </div>
    </div>
  );
}
