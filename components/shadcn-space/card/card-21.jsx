import { Check, X } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const differenceData = [
  {
    other: "Multiple subjects competing for a student's attention.",
    introduction: "One subject. One focus.",
    our: "Dedicated exclusively to mathematics.",
  },
  {
    other: "Broader academic programmes may offer less subject-specific depth.",
    introduction: "Specialised expertise.",
    our: "An Engineer with an M.Sc. in Mathematics and 15 years of teaching experience.",
  },
  {
    other: "Larger batches can make it harder for students to ask questions.",
    introduction: "Focused learning.",
    our: "A maximum of 20 students per batch.",
  },
  {
    other: "Assessments may vary in frequency and subject-specific focus.",
    introduction: "Structured preparation.",
    our: "Chapter-wise tests, weekly tests and test series.",
  },
  {
    other: "Additional learning support may depend on the regular class schedule.",
    introduction: "Beyond regular classes.",
    our: "Sunday extra classes from 10 AM to 2 PM.",
  },
];

const ShineBorder = ({
  children,
  className,
  borderWidth = 3,
  duration = 4,
  color = "var(--color-primary)",
  borderRadius = "1.5rem"
}) => {
  return (
    <>
      <style>{`
        @keyframes rotating-beam {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        .animate-rotating-beam {
          animation: rotating-beam var(--duration, 4s) linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-rotating-beam { animation: none; }
        }
      `}</style>
      <div
        className={cn("relative overflow-hidden border p-(--bw)", className)}
        style={
          {
            "--bw": `${borderWidth}px`,
            borderRadius: borderRadius
          }
        }
      >
        {/* Animated Conic Beam (meteor effect) */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div
            className="absolute left-1/2 top-1/2 h-[200%] w-[200%] animate-rotating-beam origin-center"
            style={
              {
                background: `conic-gradient(from 90deg, transparent 0%, transparent 85%, ${color} 100%)`,
                "--duration": `${duration}s`
              }
            }
          />
        </div>

        {/* Subtle static border */}
        <div
          className="absolute inset-0 border border-border/50 pointer-events-none z-20"
          style={{ borderRadius: borderRadius }}
        />

        {/* Content Layer */}
        <div
          className="relative z-10 bg-card h-full"
          style={{ borderRadius: `calc(${borderRadius} - var(--bw))` }}
        >
          {children}
        </div>
      </div>
    </>
  );
};

const ComparisonCard = () => {
  return (
    <>
      <ShineBorder
        borderWidth={2}
        duration={4}
        color="var(--color-primary)"
        borderRadius="1.5rem"
        className="mx-auto w-full max-w-239"
      >
        <Card
          className="w-full p-3 ring-0 border-0 bg-transparent"
          style={{ borderRadius: "inherit" }}
        >
          <CardContent className="p-0">
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-6">
              {/* Other coaching centres */}
              <div className="flex flex-col gap-6 p-6 md:row-span-8 md:grid md:grid-rows-subgrid">
                <h3 className="text-xl sm:text-2xl font-medium text-foreground">
                  General Coaching Programmes
                </h3>
                <p className="text-sm text-muted-foreground">A broader academic approach.</p>
                <Separator />
                <ul className="flex flex-col gap-5 md:row-span-5 md:grid md:grid-rows-subgrid">
                  {differenceData.map((item) => (
                    <li key={item.introduction} className="flex items-start gap-3">
                      <X className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                      <span className="text-base text-muted-foreground">{item.other}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Equbal Classes */}
              <Card className="dark relative overflow-hidden rounded-2xl bg-background p-6 ring-0 border md:row-span-8 md:grid md:grid-rows-subgrid">
                {/* Background Ellipse effect */}
                <div className="absolute -right-64 -bottom-48 size-116 rounded-full bg-white/50 opacity-50 blur-3xl" />

                <div className="relative z-10 flex flex-col gap-6 md:row-span-8 md:grid md:grid-rows-subgrid">
                  <h3 className="comparison-brand-title text-xl sm:text-2xl font-medium">Equbal Classes</h3>
                  <p className="comparison-brand-subtitle text-sm">Mathematics. Our sole focus.</p>
                  <Separator className="bg-border" />
                  <ul className="flex flex-col gap-5 md:row-span-5 md:grid md:grid-rows-subgrid">
                    {differenceData.map((item) => (
                      <li key={item.introduction} className="flex items-start gap-3">
                        <Check className="size-5 shrink-0" aria-hidden="true" />
                        <span className="text-base">
                          <strong className="font-medium">{item.introduction}</strong>{' '}{item.our}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </div>
          </CardContent>
        </Card>
      </ShineBorder>
    </>
  );
};

export default ComparisonCard;
