"use client";

import { useEffect, useRef, useState, createElement } from 'react';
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
        className="absolute left-9 top-0 h-full w-0.5 bg-border -translate-x-1/2"
        aria-hidden="true"
      ></div>
      <div className="space-y-8">{children}</div>
    </div>
  );
}

interface TimelineItemProps {
  iconName: keyof typeof LucideIcons;
  title: string;
  description: string;
}

export function TimelineItem({ iconName, title, description }: TimelineItemProps) {
  const ref = useRef<HTMLLIElement>(null);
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
        observer.unobserve(ref.current);
      }
    };
  }, []);
  
  const Icon = LucideIcons[iconName] as LucideIcon;

  return (
    <li 
      ref={ref}
      className={cn(
        "flex items-start gap-6 opacity-0",
        isVisible && "timeline-item-animation"
      )}
    >
      <div className="relative flex h-18 w-18 items-center justify-center">
        <div className="absolute left-9 top-1/2 h-0.5 w-full -translate-x-full -translate-y-1/2 bg-border"></div>
        <div className="z-10 flex h-18 w-18 items-center justify-center rounded-full bg-primary text-primary-foreground">
          {Icon ? <Icon className="h-8 w-8" /> : null}
        </div>
      </div>
      <div className="pt-1.5">
        <h4 className="text-xl font-semibold">{title}</h4>
        <p className="mt-1 text-muted-foreground">{description}</p>
      </div>
    </li>
  );
}
