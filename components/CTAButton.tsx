"use client";

import { useFunnel } from "./FunnelProvider";

export function CTAButton({
  children = "Book a Free Discovery Call",
  variant = "primary",
  className = "",
}: {
  children?: React.ReactNode;
  variant?: "primary" | "ghost" | "tier";
  className?: string;
}) {
  const { open } = useFunnel();
  return (
    <button
      className={`btn btn--${variant} ${className}`}
      onClick={open}
      type="button"
    >
      {children}
    </button>
  );
}
