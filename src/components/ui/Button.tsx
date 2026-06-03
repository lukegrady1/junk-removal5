"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "white" | "ghost";

interface ButtonProps {
  variant?: ButtonVariant;
  href?: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-white hover:bg-primary-container/90 border-2 border-forest",
  secondary:
    "bg-transparent text-near-black border-2 border-near-black hover:bg-near-black hover:text-white",
  white:
    "bg-white text-near-black border-2 border-white hover:bg-white/90",
  ghost:
    "bg-transparent text-near-black hover:bg-surface-container-high border-2 border-transparent",
};

export function Button({
  variant = "primary",
  href,
  className,
  children,
  onClick,
  type = "button",
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center px-8 py-4 font-body text-base font-semibold tracking-[0.02em] transition-colors duration-200",
    variants[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
