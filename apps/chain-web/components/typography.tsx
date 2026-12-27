import type { ComponentProps, DetailedHTMLProps, HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function TypographyH1({ className, ...props }: ComponentProps<"h1">) {
  return (
    //@ts-ignore
    <h1
      className={cn(
        "font-medium tracking-[-0.035em] text-balance text-[clamp(30px,4vw,44px)] leading-[1.1]",
        className,
      )}
      {...props}
    />
  );
}

export function TypographyH2({ className, ...props }: ComponentProps<"h2">) {
  return (
    //@ts-ignore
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
    //@ts-ignore
    <p
      className={cn("text-[12.5px] leading-[1.6] text-ink-muted", className)}
      {...props}
    />
  );
}

export function TypographyLabel({ className, ...props }: ComponentProps<"span">) {
  return (
    //@ts-ignore
    <span
      className={cn("text-[11.5px] leading-none text-dim", className)}
      {...props}
    />
  );
}

export function TypographyMono({ className, ...props }: ComponentProps<"span">) {
  return (
    //@ts-ignore
  <span className={cn("num", className)} {...props} />
  )
}
