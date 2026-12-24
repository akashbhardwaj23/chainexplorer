import { IconArrowUpRight, IconLink } from "@tabler/icons-react";
import Link from "next/link";

import { ThemeSwitch } from "@/components/themetoggle";
import { Button } from "@repo/ui/components/button";

export function Navbar() {
  return (
    <header className="border-b border-line bg-background">
      <div className="mx-auto flex h-16 max-w-[1392px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
        <Link
          href="/"
          className="flex items-center gap-2.5 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink"
          aria-label="ChainReceipts home"
        >
          <span className="flex size-6 items-center justify-center border border-ink text-ink">
            <IconLink size={15} stroke={1.75} aria-hidden="true" />
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.02em]">
            ChainReceipts
          </span>
        </Link>
        <span className="hidden h-3.5 w-px bg-line-strong sm:block" aria-hidden="true" />
        <Link href="/explorer" className="cursor-pointer text-dim hover:text-neutral-900"><span className="hidden text-[11.5px] sm:block">Explorer</span></Link>
        </div>

        <div className="flex items-center gap-2.5">
          <ThemeSwitch />
          <Button
            variant="outline"
            className="h-8 gap-1.5 rounded-[2px] border-line-strong bg-background px-3 text-[12.5px] font-medium text-ink hover:border-ink hover:bg-background cursor-pointer"
          >
            <Link href="/explorer" className="flex items-center">
              Open explorer
              <IconArrowUpRight size={14} stroke={1.75} aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
