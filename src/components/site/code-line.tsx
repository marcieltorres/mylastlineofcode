import type { CodeSegment, TokenKind } from "@/content/site";
import { cn } from "@/lib/utils";

const tokenClass: Record<TokenKind, string> = {
  keyword: "text-syntax-keyword",
  string: "text-syntax-string",
  function: "text-syntax-function",
  number: "text-syntax-number",
  comment: "text-syntax-comment italic",
  plain: "text-card-foreground",
};

export function CodeLine({ segments, className }: { segments: CodeSegment[]; className?: string }) {
  return (
    <pre
      className={cn(
        "overflow-x-auto rounded-md bg-muted px-3 py-2.5 font-mono text-sm leading-relaxed",
        className,
      )}
    >
      <code>
        {segments.map((segment, index) => (
          <span key={index} data-token={segment.kind} className={tokenClass[segment.kind]}>
            {segment.text}
          </span>
        ))}
      </code>
    </pre>
  );
}
