"use client";
import * as React from "react";
import { cn } from "./cn";

type TabsContextType = { value: string; setValue: (v: string) => void };
const TabsCtx = React.createContext<TabsContextType | null>(null);

export function Tabs({ value, onValueChange, children }: { value: string; onValueChange: (v: string)=>void; children: React.ReactNode }) {
  return <TabsCtx.Provider value={{ value, setValue: onValueChange }}><div>{children}</div></TabsCtx.Provider>;
}
export function TabsList({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("inline-grid gap-2 rounded-xl bg-slate-100 p-1", className)} {...props} />;
}
export function TabsTrigger({ value, className, children, ...props }: { value: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ctx = React.useContext(TabsCtx)!;
  const active = ctx.value === value;
  return (
    <button
      onClick={() => ctx.setValue(value)}
      className={cn("px-3 py-1.5 rounded-lg text-sm", active ? "bg-white shadow" : "text-slate-600 hover:text-slate-800", className)}
      {...props}
    >
      {children}
    </button>
  );
}
export function TabsContent({ value, children, className }: { value: string; children: React.ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
  const ctx = React.useContext(TabsCtx)!;
  if (ctx.value !== value) return null;
  return <div className={cn(className)}>{children}</div>;
}
