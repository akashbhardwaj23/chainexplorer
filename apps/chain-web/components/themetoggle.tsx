"use client";

import { IconMoon, IconSun } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@repo/ui/components/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@repo/ui/components/tooltip";
import { cn } from "@/lib/utils";
import { Loading } from "./loading";

const OPTIONS = [
  { value: "light", label: "Light theme", Icon: IconSun },
  { value: "dark", label: "Dark theme", Icon: IconMoon },
] as const;

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const active = useMemo(() => {
     return mounted ? theme : "light";
  }, [mounted, theme])

  if(!mounted){
    return <Loading />
  }

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className="flex h-8 items-center gap-0.5 border border-line bg-surface p-0.5 cursor-pointer"
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const isActive = active === value;
        return (
          <Tooltip key={value}>
            <TooltipTrigger render={ <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={label}
                aria-pressed={isActive}
                onClick={() => setTheme(value)}
                className={cn(
                  "size-[26px] rounded-[1px] text-ink/25 hover:bg-raised hover:text-ink/50 cursor-pointer",
                  isActive &&
                    "bg-background text-ink shadow-[0_0_0_1px_var(--line-strong)] hover:bg-background hover:text-ink",
                )}
              >
                <Icon size={14} stroke={1.6} aria-hidden="true" />
              </Button>} />
            <TooltipContent>{label}</TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}