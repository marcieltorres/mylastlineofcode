export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">MyLastLineOfCode</h1>
      <p className="text-foreground/80 max-w-xl text-lg">
        Share when, where and what was the last line of code you wrote by hand, before AI took over
        the keyboard.
      </p>
      <blockquote className="text-foreground/60 font-mono text-sm">
        &quot;My hands have retired. So has my <code>reduce</code>.&quot;
      </blockquote>
      <p className="text-foreground/50 text-sm tracking-widest uppercase">Coming soon</p>
    </main>
  );
}
