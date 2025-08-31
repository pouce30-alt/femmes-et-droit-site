import * as React from "react";
import clsx from "clsx";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
  size?: "sm" | "md" | "lg";
};

export function Button({ className, variant = "default", size = "md", ...props }: Props) {
  const base = "inline-flex items-center justify-center rounded-2xl border text-sm font-medium transition focus:outline-none focus:ring disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    default: "bg-black text-white border-black hover:opacity-90",
    outline: "bg-white text-black border-black hover:bg-neutral-50",
  };
  const sizes = {
    sm: "h-9 px-3",
    md: "h-10 px-4",
    lg: "h-11 px-5 text-base",
  };
  return <button className={clsx(base, variants[variant], sizes[size], className)} {...props} />;
}
