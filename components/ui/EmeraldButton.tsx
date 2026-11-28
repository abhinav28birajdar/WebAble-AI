"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface EmeraldButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  href?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  isLoading?: boolean;
}

export function EmeraldButton({
  children,
  className = "",
  variant = "primary",
  size = "md",
  href,
  icon,
  iconPosition = "right",
  isLoading = false,
  disabled,
  ...props
}: EmeraldButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-mono text-xs uppercase tracking-wider font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-600 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer rounded-none";

  const sizeStyles = {
    sm: "px-3 py-1.5 gap-1.5 text-[11px]",
    md: "px-5 py-2.5 gap-2 text-xs",
    lg: "px-6 py-3.5 gap-2.5 text-xs",
  };

  const variantStyles = {
    primary:
      "bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white shadow-none",
    secondary:
      "bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-700 shadow-none",
    outline:
      "border border-neutral-200 dark:border-neutral-800 hover:border-emerald-600 text-neutral-800 dark:text-neutral-200 hover:text-emerald-600 hover:bg-neutral-50 dark:hover:bg-neutral-850 shadow-none",
    ghost:
      "text-neutral-700 hover:text-emerald-600 dark:text-neutral-300 dark:hover:text-emerald-400 hover:bg-neutral-50 dark:hover:bg-neutral-850 shadow-none",
    danger:
      "bg-rose-600 hover:bg-rose-700 text-white shadow-none",
  };

  const content = (
    <>
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-3.5 w-3.5 text-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8H4z"
          />
        </svg>
      )}
      {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {content}
    </button>
  );
}
