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
        className="absolute left-1/2 top-4 hidden h-full w-0.5 -translate-x-1/2 bg-border md:block"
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
  const isMdEven = index % 2 === 0;

  const contentOrderClass = isMdEven ? "md:order-3" : "md:order-1";
  const textAlignClass = isMdEven ? "md:text-left" : "md:text-right";
  
  return (
    <li
      ref={ref}
      className={cn("opacity-0", isVisible && "timeline-item-animation")}
    >
      <div className="flex items-center md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-12">
        {/* Desktop Content */}
        <div className={cn("hidden md:block", contentOrderClass, textAlignClass)}>
          <div className="p-4 rounded-lg border bg-card">
            <h4 className="text-xl font-semibold">{title}</h4>
            <p className="mt-1 text-muted-foreground">{description}</p>
          </div>
        </div>
        
        {/* Icon */}
        <div className="order-2 z-10 flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shrink-0">
          {Icon ? <Icon className="h-8 w-8 md:h-10 md:w-10" /> : null}
        </div>
        
        {/* Mobile Content */}
        <div className="order-3 w-full pl-4 md:hidden">
          <div className="p-4 rounded-lg border bg-card">
            <h4 className="text-xl font-semibold">{title}</h4>
            <p className="mt-1 text-muted-foreground">{description}</p>
          </div>
        </div>
      </div>
    </li>
  );
}
