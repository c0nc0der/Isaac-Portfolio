import * as React from "react";
import clsx from "clsx";

export function Badge({ variant = "default", className, ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: "default" | "secondary" | "outline" }) {
  const base = "inline-flex items-center rounded-full px-2 py-1 text-xs";
  const variants = {
    default: "bg-blue-600 text-white",
    secondary: "bg-slate-200 text-slate-900",
    outline: "border border-slate-300 text-slate-700"
  };
  return <span className={clsx(base, variants[variant], className)} {...props} />;
}
