import { cn } from "@/lib/utils";

type ExternalLinkProps = Omit<React.ComponentProps<"a">, "target" | "rel"> & { href: string };

export function ExternalLink({ className, ...props }: ExternalLinkProps) {
  return <a target="_blank" rel="noopener noreferrer" className={cn(className)} {...props} />;
}
