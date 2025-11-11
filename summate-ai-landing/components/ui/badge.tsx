import * as React from "react";
import { cn } from "./cn";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("inline-flex items-center rounded-full border border-slate-300 bg-slate-100 px-2 py-0.5 text-xs", className)} {...props} />;
}
