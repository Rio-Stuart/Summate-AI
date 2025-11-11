"use client";
import * as React from "react";
import { cn } from "./cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "secondary" | "destructive";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

const base = "inline-flex items-center justify-center rounded-2xl font-medium transition-all disabled:opacity-50 disabled:pointer-events-none";
const variants: Record<string,string> = {
  default: "bg-slate-900 text-white hover:-translate-y-0.5 shadow",
  outline: "border border-slate-300 hover:bg-slate-50",
  ghost: "hover:bg-slate-100",
  secondary: "bg-slate-100 hover:bg-slate-200",
  destructive: "bg-red-600 text-white hover:bg-red-700"
};
const sizes: Record<string,string> = {
  sm: "text-sm px-3 py-1.5",
  md: "text-sm px-4 py-2",
  lg: "text-base px-5 py-2.5"
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "default", size = "md", ...props }, ref
){
  return <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />;
});
