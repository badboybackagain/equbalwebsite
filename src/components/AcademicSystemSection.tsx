"use client";

import { AdmissionLink } from "@/components/AdmissionDialog";
import { useState } from "react";
import { SITE_CONFIG } from "@/config/site";

const SYSTEM_STEPS = [
  {
    num: "01",
    title: "Concept Explanation",
    summary:
      "The teacher uses diagrams and examples to explain why each rule or theorem works before assigning exercises.",
    parentOutcome: "Prevents blind formula memorisation from day one.",
  },
  {
    num: "02",
    title: "Guided Problem Solving",
    summary:
      "Students practise breaking down textbook, Exemplar, and word problems step by step under teacher observation.",
    parentOutcome: "Helps students tackle unfamiliar questions on their own.",
  },
  {
    num: "03",
    title: "Chapter Assessment",
    summary:
      "Each chapter ends with a test to check students’ understanding before the next topic.",
    parentOutcome:
      "Shows which topics your child understands and which need more practice.",
  },
  {
    num: "04",
    title: "Weekly Assessment",
    summary:
      "Consistent weekly written tests keep older concepts active and highlight recurring slips early.",
    parentOutcome:
      "Identifies learning gaps weeks before school terminal exams.",
  },
  {
    num: "05",
    title: "Reviewing Mistakes",
    summary:
      "Scripts are checked for sign errors, skipped reasoning steps, and presentation habits as well as final answers.",
    parentOutcome: "Helps students avoid repeating the same mistakes in exams.",
  },
  {
    num: "06",
    title: "Structured Test Series",
    summary:
      "Cumulative tests and full syllabus mock papers help students choose sections, work faster, and maintain focus throughout a three hour exam.",
    parentOutcome: "Builds familiarity with board patterns and time management.",
  },
  {
    num: "07",
    title: "Free Sunday Extra Support",
    summary:
      "Dedicated Free Sunday doubt and reinforcement sessions (10:00 AM to 2:00 PM) give students extra help with difficult concepts.",
    parentOutcome: "Students never carry unresolved chapter doubts into a new week.",
  },
];

export function AcademicSystemSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SYSTEM_STEPS[activeIndex];

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="divide-y divide-hairline border-y border-hairline bg-canvas">
          {SYSTEM_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-expanded={isActive}
                className={`flex w-full cursor-pointer items-start gap-4 px-4 py-4 text-left transition-colors sm:px-5 ${
                  isActive ? "bg-stone" : "hover:bg-stone/50"
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold ${
                    isActive ? "text-ink" : "text-muted"
                  }`}
                >
                  {step.num}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-semibold text-ink">
                      {step.title}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {isActive ? "Active" : "View"}
                    </span>
                  </div>
                  {isActive && (
                    <div className="mt-2 space-y-2">
                      <p className="text-sm leading-relaxed text-charcoal">
                        {step.summary}
                      </p>
                      <p className="border-l-2 border-ink pl-3 text-xs font-medium text-ink">
                        Parent benefit: {step.parentOutcome}
                      </p>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 lg:col-span-5">
        <div className="border border-hairline bg-canvas p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Classroom Schedule &amp; Batch Standard
          </p>
          <h3 className="mt-2 text-xl font-semibold text-ink">
            Operating Hours &amp; Free Sunday Support
          </h3>
          <dl className="mt-5 divide-y divide-hairline border-y border-hairline text-sm">
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="min-w-0 font-medium text-ink">Monday to Saturday</dt>
              <dd className="shrink-0 whitespace-nowrap text-right font-mono text-xs font-semibold text-ink">
                4:00 PM to 9:00 PM
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="min-w-0 font-medium text-ink">Free Sunday Extra Classes</dt>
              <dd className="shrink-0 whitespace-nowrap text-right font-mono text-xs font-semibold text-ink">
                10:00 AM to 2:00 PM
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="min-w-0 font-medium text-ink">Maximum Batch Size</dt>
              <dd className="shrink-0 whitespace-nowrap text-right font-mono text-xs font-semibold text-ink">
                {SITE_CONFIG.maxBatchSize} Students
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            These hours cover all batches for Classes 7 to 12. Students attend
            at their scheduled batch time. Enquire to
            confirm available batches and fees for your child&apos;s grade and
            board.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <AdmissionLink
              className="bg-ink px-5 py-2.5 text-xs font-semibold text-canvas hover:bg-charcoal"
            >
              Enquire for Admission
            </AdmissionLink>
            <span className="self-center font-mono text-[11px] text-muted">
              Step {current.num} / 07 selected
            </span>
          </div>
        </div>

        {/* Click-to-play classroom moment video (lightweight, poster-first, no forced autoplay) */}
        <div className="border border-hairline bg-canvas p-3">
          <video
            controls
            preload="none"
            playsInline
            poster="/images/classroom/classroom-focused-study.webp"
            className="aspect-video w-full bg-stone object-cover"
          >
            <source src="/video/classroom-moment.mp4" type="video/mp4" />
          </video>
          <p className="mt-2 px-1 text-xs text-muted">
            Inside Equbal Classes, Kharadi, with focused Mathematics practice and
            supervision.
          </p>
        </div>
      </div>
    </div>
  );
}
