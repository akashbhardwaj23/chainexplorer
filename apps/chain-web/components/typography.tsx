import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/** Page-level statement. Only one per view. */
export function TypographyH1({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "font-medium tracking-[-0.035em] text-balance text-[clamp(30px,4vw,44px)] leading-[1.1]",
        className,
      )}
      {...props}
    />
  );
}

/** View title, e.g. "Explorer" or a section heading. */
export function TypographyH2({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "text-[19px] font-medium tracking-[-0.025em] leading-none",
        className,
      )}
      {...props}
    />
  );
}

export function TypographyP({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn("text-[12.5px] leading-[1.6] text-ink-muted", className)}
      {...props}
    />
  );
}

/** Field labels and column headers. */
export function TypographyLabel({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn("text-[11.5px] leading-none text-dim", className)}
      {...props}
    />
  );
}

/** Monospaced operational value: hashes, counts, prices, timestamps. */
export function TypographyMono({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("num", className)} {...props} />;
}
