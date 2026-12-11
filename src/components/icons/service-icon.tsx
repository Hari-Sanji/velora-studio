import { Globe, Layers, ShoppingBag, Sparkles, type LucideProps } from "lucide-react";

const MAP = { globe: Globe, layers: Layers, "shopping-bag": ShoppingBag, sparkles: Sparkles } as const;

export function ServiceIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = MAP[name as keyof typeof MAP] ?? Globe;
  return <Icon strokeWidth={1.4} aria-hidden="true" {...props} />;
}
