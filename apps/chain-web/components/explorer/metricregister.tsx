import {
  IconArrowDownRight,
  IconArrowUpRight,
  IconMinus,
} from "@tabler/icons-react";

import { ChainDot } from "@/components/chainmark";
import { Skeleton } from "@repo/ui/components/skeleton";
import type { ChainId } from "@/lib/chain";
import { formatSignedDelta, roundDelta } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface RegisterMetric {
  id: string;
  chain: ChainId;
  label: string;
  value: string;
  unit: string;
  delta: number | null;
  deltaDigits: number;
  isLoading: boolean;
}

function DeltaLine({
  delta,
  digits,
}: {
  delta: number | null;
  digits: number;
}) {
  if (delta === null) {
    return (
      <div className="flex items-center gap-1.5 text-[12px] leading-[14px] text-dim">
        <IconMinus size={12} stroke={1.75} className="text-ink-muted" aria-hidden="true" />
        <span className="num">awaiting update</span>
      </div>
    );
  }

  const rounded = roundDelta(delta, digits);

  if (rounded === 0) {
    return (
      <div className="flex items-center gap-1.5 text-[12px] leading-[14px] text-dim">
        <IconMinus size={12} stroke={1.75} className="text-ink-muted" aria-hidden="true" />
        <span className="truncate">no change since previous update</span>
      </div>
    );
  }

  const Icon = rounded > 0 ? IconArrowUpRight : IconArrowDownRight;

  return (
    <div className="flex items-center gap-1.5 text-[12px] leading-[14px] text-dim">
      <Icon size={12} stroke={1.75} className="text-ink-muted" aria-hidden="true" />
      <span className="num text-ink-muted">{formatSignedDelta(delta, digits)}</span>
      <span className="truncate">since previous update</span>
    </div>
  );
}

export function MetricRegister({
  metrics,
  className,
}: {
  metrics: RegisterMetric[];
  className?: string;
}) {
  return (
    <section
      aria-label="Chain metrics"
      className={cn(
        "grid grid-cols-2 divide-y divide-line border border-line-strong bg-background lg:grid-cols-4 lg:divide-y-0 lg:divide-x",
        className,
      )}
    >
      {metrics.map((metric) => (
        <div
          key={metric.id}
          className="grid min-w-0 grid-rows-[14px_30px_14px] content-center gap-1.5 border-line px-4 py-3 lg:border-r-0 odd:border-r odd:border-r-line lg:odd:border-r-0"
        >
          <div className="flex min-w-0 items-center gap-1.5 text-[12px] leading-[14px] text-ink-muted">
            <ChainDot chain={metric.chain} />
            <span className="truncate">{metric.label}</span>
          </div>

          <div className="flex min-w-0 items-baseline gap-1.5">
            {metric.isLoading ? (
              <Skeleton className="h-[24px] w-28" />
            ) : (
              <>
                <span className="num text-[28px] font-medium leading-none tracking-[-0.025em] text-ink">
                  {metric.value}
                </span>
                <span className="num text-[12px] leading-none text-dim">
                  {metric.unit}
                </span>
              </>
            )}
          </div>

          <DeltaLine delta={metric.delta} digits={metric.deltaDigits} />
        </div>
      ))}
    </section>
  );
}
