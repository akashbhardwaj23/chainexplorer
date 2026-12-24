import { IconLink } from "@tabler/icons-react";
import Link from "next/link";
import { TooltipTrigger, Tooltip, TooltipContent } from "./ui/tooltip";
import { Button } from "./ui/button";

const LINKS = [
  { label: "Explorer", href: "/explorer" },
  { label: "API", href: null },
  { label: "Status", href: null },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-line-strong">
      <div className="mx-auto flex max-w-[1392px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-5 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center border border-ink text-ink">
            <IconLink size={12} stroke={1.75} aria-hidden="true" />
          </span>
          <span className="text-[15px] font-medium tracking-[-0.01em]">
            ChainReceipts
          </span>
        </div>

        <nav aria-label="Footer" className="flex items-center gap-5 text-[14px]">
          {LINKS.map(({ label, href }) =>
            href ? (
              <Link
                key={label}
                href={href}
                className="text-ink-muted hover:text-ink"
              >
                {label}
              </Link>
            ) : (
              <Tooltip key={label}>
                <TooltipTrigger render={<span key={label} aria-disabled="true" className="text-dim cursor-pointer">
                  {label}
                </span>} />
                <TooltipContent>
                  <p>Coming Soon</p>
                </TooltipContent>
              </Tooltip>
            ),
          )}
        </nav>

        <span className="num text-[12px] text-dim">@ {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
