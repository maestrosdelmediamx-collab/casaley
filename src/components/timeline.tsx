"use client";

import { useEffect, useRef, useState, createElement, Children, cloneElement } from 'react';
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
        className="absolute left-1/2 top-4 h-full w-0.5 -translate-x-1/2 bg-border"
        aria-hidden="true"
      ></div>
      <div className="space-y-8 md:space-y-0">
        {Children.map(children, (child, index) => 
          cloneElement(child as React.ReactElement<any>, { index })
        )}
      </div>
    </div>
  );
}

interface TimelineItemProps {
  iconName: keyof typeof LucideIcons;
  title: string;
  description: string;
  index?: number;
}

export function TimelineItem({ iconName, title, description, index = 0 }: TimelineItemProps) {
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
  const isEven = index % 2 === 0;

  return (
    <li 
      ref={ref}
      className={cn(
        "flex items-center w-full justify-center md:gap-12 opacity-0",
        isVisible && "timeline-item-animation"
      )}
    >
      <div className={cn(
        "relative flex w-full items-center",
        isEven ? "md:flex-row-reverse" : ""
      )}>
        <div className="hidden md:flex w-full"></div>
        <div className="z-10 flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shrink-0">
          {Icon ? <Icon className="h-8 w-8 md:h-10 md:w-10" /> : null}
        </div>
        <div className="w-full bg-border h-0.5"></div>
        <div className="w-full flex">
          <div className={cn("p-4 rounded-lg border bg-card w-full", isEven ? "md:text-right" : "md:text-left")}>
            <h4 className="text-xl font-semibold">{title}</h4>
            <p className="mt-1 text-muted-foreground">{description}</p>
          </div>
        </div>
      </div>
    </li>
  );
}
