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
      <div className="space-y-8 md:space-y-0">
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
  const isMdEven = index % 2 === 0;

  return (
    <li
      ref={ref}
      className={cn("opacity-0", isVisible && "timeline-item-animation")}
    >
      <div className="flex items-start md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-12">
        {/* Contenido (izquierda o derecha en desktop) */}
        <div className={cn(
          "w-full p-4 rounded-lg border bg-card",
          isMdEven ? "md:order-3 md:text-left" : "md:order-1 md:text-right",
          "ml-4 md:ml-0" // Margen solo para mobile
        )}>
          <h4 className="text-xl font-semibold">{title}</h4>
          <p className="mt-1 text-muted-foreground">{description}</p>
        </div>
        
        {/* Icono central */}
        <div className={cn(
          "order-first md:order-2 z-10 flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shrink-0",
          "md:mx-auto"
        )}>
          {Icon ? <Icon className="h-8 w-8 md:h-10 md:w-10" /> : null}
        </div>
      </div>
    </li>
  );
}
