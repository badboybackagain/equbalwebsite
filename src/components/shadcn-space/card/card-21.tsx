import { Check, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ComparisonCardProps {
  ariaLabelledBy: string;
  data: readonly {
    dimension: string;
    general: string;
    equbal: string;
  }[];
  headings: {
    area: string;
    other: string;
    ours: string;
    shortOther: string;
    shortOurs: string;
  };
}

const rowLayout = "md:grid md:grid-cols-[1fr_1.6fr_1.85fr]";

export default function ComparisonCard({
  ariaLabelledBy,
  data,
  headings,
}: ComparisonCardProps) {
  return (
    <div className="relative isolate overflow-hidden rounded-3xl border border-hairline p-0.5 shadow-[0_24px_55px_-32px_rgba(48,34,22,0.4)]">
      <div
        aria-hidden="true"
        className="comparison-beam pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[max(200%,80rem)] -translate-1/2"
      />
      <Card className="rounded-[calc(1.5rem-3px)] bg-canvas p-2 text-ink ring-0 sm:p-3">
        <CardContent className="p-0">
          <div role="table" aria-labelledby={ariaLabelledBy}>
            <div
              role="row"
              className={`sr-only md:not-sr-only ${rowLayout} items-stretch text-xs font-bold tracking-wider uppercase`}
            >
              <div role="columnheader" className="px-5 py-5 text-muted lg:px-6">
                {headings.area}
              </div>
              <div role="columnheader" className="px-5 py-5 text-muted lg:px-6">
                {headings.other}
              </div>
              <div
                role="columnheader"
                className="rounded-t-2xl bg-ink px-5 py-5 text-canvas lg:px-6"
              >
                {headings.ours}
              </div>
            </div>
            <div role="rowgroup" className="grid gap-2 md:block">
              {data.map((row) => (
                <div
                  key={row.dimension}
                  role="row"
                  className={`group overflow-hidden rounded-xl border border-hairline bg-stone/70 p-3.5 md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:p-0 ${rowLayout}`}
                >
                  <div
                    role="rowheader"
                    className="text-base leading-snug font-bold text-ink md:border-t md:border-hairline md:px-5 md:py-4 lg:px-6"
                  >
                    {row.dimension}
                  </div>
                  <div
                    role="cell"
                    className="py-3 text-sm leading-relaxed text-muted md:border-t md:border-hairline md:px-5 md:py-4 lg:px-6"
                  >
                    <span aria-hidden="true" className="mb-1 block text-[11px] font-bold tracking-wider uppercase md:hidden">
                      {headings.shortOther}
                    </span>
                    <span className="flex items-start gap-2.5">
                      <X aria-hidden="true" className="mt-1 size-4 shrink-0" />
                      <span>{row.general}</span>
                    </span>
                  </div>
                  <div
                    role="cell"
                    className="rounded-xl bg-ink px-3 py-3 text-sm leading-relaxed font-medium text-canvas md:rounded-none md:border-t md:border-canvas/15 md:px-5 md:py-4 md:group-last:rounded-b-2xl lg:px-6"
                  >
                    <span aria-hidden="true" className="mb-1 block text-[11px] font-bold tracking-wider text-accent-light uppercase md:hidden">
                      {headings.shortOurs}
                    </span>
                    <span className="flex items-start gap-2.5">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-light" />
                      <span>{row.equbal}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
