import { Leaf } from "lucide-react";

export function Header() {
  return (
    <header className="flex items-center gap-2">
        <Leaf className="h-8 w-8 text-primary" strokeWidth={1.5} />
        <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight text-primary">
          Tamil Mann
        </h1>
    </header>
  );
}
