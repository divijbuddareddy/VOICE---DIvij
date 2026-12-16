import { cn } from "@/lib/utils";

// Reusable Voice AI Agent Builder brand text. Theme-aware by default.
// Pass `inverse` to force white text on dark surfaces.
export function BrandLogo({
  className,
  inverse = false,
}: {
  className?: string;
  inverse?: boolean;
  mark?: boolean;
}) {
  return (
    <div className={cn("flex items-center select-none", className)}>
      <span
        className={cn(
          "font-bold text-sm tracking-tight text-foreground uppercase whitespace-nowrap",
          inverse && "text-white"
        )}
      >
        VOICE AI AGENT BUILDER
      </span>
    </div>
  );
}
