import { Leaf, Cpu } from "lucide-react";

export function Header() {
  return (
    <header className="py-8">
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
            <Leaf className="h-10 w-10 text-primary" strokeWidth={1.5} />
            <Cpu className="h-10 w-10 text-primary" strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary">
          Tamil Mann
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-foreground/80">
          Visually merging modern technology with Tamil Nadu's agricultural essence.
        </p>
      </div>
    </header>
  );
}
