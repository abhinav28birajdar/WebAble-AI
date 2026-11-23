"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface GsapHeroTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}

export function GsapHeroReveal({
  children,
  className = "",
  delay = 0.1,
}: GsapHeroTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(containerRef.current, {
        y: 40,
        opacity: 0,
        duration: 1.1,
        delay,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function GsapStaggerList({
  children,
  className = "",
  stagger = 0.08,
  delay = 0.2,
}: GsapHeroTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const items = containerRef.current?.children;
      if (items && items.length > 0) {
        gsap.from(items, {
          y: 25,
          opacity: 0,
          duration: 0.8,
          stagger,
          delay,
          ease: "power2.out",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [stagger, delay]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function GsapBadgeShine({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!badgeRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        badgeRef.current,
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.7)" }
      );
    }, badgeRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={badgeRef} className={className}>
      {children}
    </div>
  );
}
