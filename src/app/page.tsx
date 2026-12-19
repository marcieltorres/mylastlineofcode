import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
        MyLastLineOfCode
      </h1>
      <p className="text-muted-foreground max-w-xl text-lg">
        Share when, where and what was the last line of code you wrote by hand, before AI took over
        the keyboard.
      </p>
      <blockquote className="text-syntax-comment font-mono text-sm">
        {"// "}My hands have retired. So has my <code>reduce</code>.
      </blockquote>
      <Badge variant="outline" className="font-mono tracking-widest uppercase">
        Coming soon
      </Badge>
    </main>
  );
}
