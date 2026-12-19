import { cn } from "@/lib/utils";

/** Renders text as a code comment, e.g. "// my hands have retired". */
export function CodeComment({ children, className }: { children: string; className?: string }) {
  return <p className={cn("font-mono text-syntax-comment", className)}>{`// ${children}`}</p>;
}
