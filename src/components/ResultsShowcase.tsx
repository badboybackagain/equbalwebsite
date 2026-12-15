"use client";

import { AdmissionLink } from "@/components/AdmissionDialog";
import Image from "next/image";
import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { NumberTicker } from "@/components/shadcn-space/number-ticker/number-ticker-01";
import resultsData from "@/data/results.json";

interface StudentAchiever {
  name: string;
  portraitImage?: string;
  portraitCrop?: { position: string; zoom: number };
  overallPercent: string;
  overallNumeric: number;
  mathsPercent?: string;
  subjectNote?: string;
  school?: string;
  board: string;
}

interface YearRecord {
  year: string;
  label: string;
  examTitle: string;
  boards: string[];
  posterImage: string;
  highestPercent: string;
  highestMaths?: string;
  ninetyPlusCount: number;
  totalListedCount: number;
  scoreNote: string;
  students: StudentAchiever[];
}

const YEARS = resultsData.years as YearRecord[];

function formatAcademicYear(year: string) {
  const [first, last] = year.split("-");
  return `${first} to ${first.slice(0, 2)}${last}`;
}

const EVIDENCE_REASONS = [
  {
    metric: "15 Years",
    label: "Maths Expertise",
    detail: "We have taught mathematics exclusively since 2015. Every class and test focuses on that subject.",
  },
  {
    metric: "Max 20",
    label: "Students Per Batch",
    detail: "Small batches give the teacher time to check each student's written steps.",
  },
  {
    metric: "Weekly",
    label: "Chapter & Weekly Tests",
    detail: "Weekly checks identify gaps during the term, well before preliminary board exams.",
  },
  {
    metric: "Sundays",
    label: "Extra Doubt Classes",
    detail: "Dedicated 10 AM to 2 PM Sunday sessions to reinforce difficult chapters.",
  },
];

export function ResultsShowcase({ mode = "preview" }: { mode?: "preview" | "full" }) {
  const [yearIndex, setYearIndex] = useState(0);
  const [boardFilter, setBoardFilter] = useState<string>("ALL");
  const id = useId();
  const selectorId = `${id}-years`;
  const panelId = `${id}-results`;
  const YearHeading = mode === "full" ? "h2" : "h3";

  const activeYear = YEARS[yearIndex];

  function selectYear(index: number) {
    if (index === yearIndex) return;
    setYearIndex(index);
    setBoardFilter("ALL");
  }

  function navigateYears(event: KeyboardEvent<HTMLDivElement>) {
    const last = YEARS.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
        next = yearIndex === 0 ? last : yearIndex - 1;
        break;
      case "ArrowRight":
        next = yearIndex === last ? 0 : yearIndex + 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    selectYear(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  const filteredStudents = activeYear.students.filter((s) => {
    if (boardFilter === "ALL") return true;
    return s.board.includes(boardFilter);
  });

  const topThree = filteredStudents.slice(0, 3);
  const restStudents =
    mode === "preview"
      ? filteredStudents.slice(3, 15)
      : filteredStudents.slice(3);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div id={selectorId} tabIndex={-1} className="rounded-2xl border border-hairline bg-canvas p-4 shadow-xs sm:p-5">
        <YearHeading id={`${id}-year-label`} className="mb-3 text-base font-semibold text-ink">
          Choose an academic year
        </YearHeading>
        <div
          role="tablist"
          aria-labelledby={`${id}-year-label`}
          onKeyDown={navigateYears}
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {YEARS.map((y, index) => {
            const active = index === yearIndex;
            return (
              <button
                key={y.year}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-selected={active}
                aria-controls={panelId}
                tabIndex={active ? 0 : -1}
                onClick={() => selectYear(index)}
                className={`flex min-h-14 cursor-pointer flex-col items-start justify-center gap-0.5 rounded-xl border px-3 py-2 text-left transition-colors sm:px-4 ${
                  active
                    ? "border-ink bg-ink text-canvas"
                    : "border-hairline bg-stone text-ink hover:border-accent/40 hover:bg-accent-soft"
                }`}
              >
                <span className="text-sm font-bold">{formatAcademicYear(y.year)}</span>
                <span className={`text-[11px] ${active ? "text-canvas/85" : "text-muted"}`}>
                  {y.ninetyPlusCount} scored 90%+
                </span>
              </button>
            );
          })}
        </div>

      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={`${id}-tab-${yearIndex}`} tabIndex={0} className="space-y-5 rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {activeYear.boards.length > 1 && (
            <div role="group" aria-label="Filter results by board" className="flex items-center gap-1 rounded-xl border border-hairline bg-canvas p-1">
              {["ALL", ...activeYear.boards].map((b) => (
                <button
                  key={b}
                  type="button"
                  aria-pressed={boardFilter === b}
                  onClick={() => setBoardFilter(b)}
                  className={`min-h-10 cursor-pointer rounded-lg px-3 text-xs font-semibold transition-colors ${
                    boardFilter === b
                      ? "bg-ink text-canvas"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {b === "ALL" ? "All Boards" : b}
                </button>
              ))}
            </div>
          )}

          <a
            href={activeYear.posterImage}
            target="_blank"
            rel="noopener"
            className="ml-auto inline-flex min-h-11 items-center rounded-xl border border-hairline bg-canvas px-3 text-xs font-semibold text-ink transition-colors hover:border-ink"
          >
            View original {formatAcademicYear(activeYear.year)} poster
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="flex flex-col justify-between gap-2 rounded-xl border border-hairline bg-canvas p-4 text-xs text-charcoal sm:flex-row sm:items-center">
          <div>
            <span className="font-semibold text-ink">
              {activeYear.label} · {activeYear.examTitle}
            </span>
            <p className="mt-1">{activeYear.scoreNote}</p>
          </div>
          <span className="shrink-0 font-mono text-[11px] text-muted">
            {filteredStudents.length} listed achievers
          </span>
        </div>

        {/* Top three achievers */}
        <div className="grid gap-4 md:grid-cols-3">
          {topThree.map((student, idx) => (
            <article
              key={`${activeYear.year}-top-${student.name}`}
              className="story-card flex flex-col justify-between rounded-2xl border border-hairline bg-canvas p-4 shadow-xs lg:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Top Achiever #{idx + 1} · {formatAcademicYear(activeYear.year)}
                  </span>
                  <span className="shrink-0 rounded-full border border-hairline bg-stone px-2 py-0.5 font-mono text-[10px] font-medium text-ink">
                    {student.board}
                  </span>
                </div>
                <p className="mt-4 text-4xl font-semibold tracking-tight text-ink">
                  <NumberTicker
                    key={`${activeYear.year}-num-${student.name}`}
                    end={student.overallNumeric}
                    start={Math.max(80, Math.floor(student.overallNumeric - 12))}
                    decimals={student.overallPercent.includes(".") ? (student.overallPercent.split(".")[1]?.replace("%", "").length ?? 1) : 0}
                    duration={1.1}
                    suffix="%"
                  />
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                  Overall Class 10 Board Score
                </p>
                {student.mathsPercent && (
                  <p className="mt-2 inline-block border border-ink bg-ink px-2.5 py-1 text-xs font-semibold text-canvas">
                    Mathematics: {student.mathsPercent}
                  </p>
                )}
                {student.subjectNote && (
                  <p className="mt-2 font-mono text-[11px] text-muted">
                    {student.subjectNote}
                  </p>
                )}
              </div>
              <div className="mt-5 flex items-center gap-3 border-t border-hairline pt-4">
                {student.portraitImage && (
                  <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-xl bg-stone lg:w-24">
                    <Image
                      src={student.portraitImage}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 96px, 80px"
                      className="object-cover"
                      style={{
                        objectPosition: student.portraitCrop?.position,
                        transformOrigin: student.portraitCrop?.position,
                        scale: student.portraitCrop?.zoom,
                      }}
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <h4 className="text-base leading-snug font-semibold text-ink lg:text-lg">
                    {student.name}
                  </h4>
                  {student.school && (
                    <p className="mt-1 text-xs font-medium text-muted">
                      {student.school} School
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {restStudents.length > 0 && (
          <ul aria-label="Honour roll" className="flex flex-wrap gap-3">
            {restStudents.map((student) => (
              <li
                key={`${activeYear.year}-${student.name}`}
                className="flex min-w-0 grow basis-full items-center justify-between gap-3 rounded-xl border border-hairline bg-canvas px-4 py-3.5 sm:basis-[calc((100%_-_0.75rem)/2)] lg:basis-[calc((100%_-_2.25rem)/4)]"
              >
                <div className="min-w-0">
                  <p className="text-sm leading-snug font-semibold text-ink">
                    {student.name}
                  </p>
                  <p className="text-[11px] text-muted">
                    {student.school ? `${student.school} · ` : ""}
                    {student.board}
                  </p>
                  {student.mathsPercent && (
                    <p className="mt-0.5 font-mono text-[11px] font-medium text-ink">
                      Maths: {student.mathsPercent}
                    </p>
                  )}
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-lg font-semibold tracking-tight text-ink">
                    {student.overallPercent}
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-muted">
                    Overall
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="flex justify-end">
          <a href={`#${selectorId}`} className="inline-flex min-h-11 items-center rounded-xl border border-hairline bg-canvas px-4 text-sm font-semibold text-ink hover:border-ink">
            Choose another year <span aria-hidden="true" className="ml-2">↑</span>
          </a>
        </div>
      </div>

      {/* Footer Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
        <p className="max-w-xl text-xs text-muted">
          Scores above are reported directly from Equbal Classes academic result
          posters (2022 to 2026). Where Mathematics marks were printed separately from
          board aggregates, both are shown explicitly.
        </p>
        <div className="flex flex-wrap gap-3">
          {mode === "preview" && (
            <Link
              href="/results/"
              className="border border-hairline bg-canvas px-5 py-2.5 text-xs font-semibold text-ink hover:border-ink"
            >
              View Complete 2022 to 2026 Honour Roll →
            </Link>
          )}
          <AdmissionLink
            className="bg-ink px-5 py-2.5 text-xs font-semibold text-canvas hover:bg-charcoal"
          >
            Enquire for Admission
          </AdmissionLink>
        </div>
      </div>
      <ResultsContext />
    </div>
  );
}

function ResultsContext() {
  return (
    <div className="space-y-5">
      {/* Primary Evidence Metric Flex */}
      <div className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-ink p-6 text-canvas">
          <p className="font-mono text-[11px] uppercase tracking-wider text-canvas/70">
            Four Years of Results
          </p>
          <p className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
            64
          </p>
          <p className="mt-1.5 text-xs text-canvas/80">
            Listed 90%+ Class 10 Board achievers across 2022 to 2026
          </p>
        </div>
        <div className="bg-canvas p-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            2024 to 2025 Highest (CBSE / ICSE)
          </p>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            98.5%
          </p>
          <p className="mt-1.5 text-xs text-muted">
            20 listed students scored 90% and above
          </p>
        </div>
        <div className="bg-canvas p-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            2025 to 2026 Highest (CBSE)
          </p>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            98.4%
          </p>
          <p className="mt-1.5 text-xs text-muted">
            18 listed CBSE students scored 90% and above
          </p>
        </div>
        <div className="bg-canvas p-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            2023 to 2024 Individual Maths Peak
          </p>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            100%
          </p>
          <p className="mt-1.5 text-xs text-muted">
            Plus four students scoring 98% in Mathematics
          </p>
        </div>
      </div>

      <div className="border border-hairline bg-canvas p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-2 border-b border-hairline pb-4 sm:flex-row sm:items-baseline">
          <h3 className="text-lg font-semibold text-ink">
            Why Choose Equbal Classes? Follow the Evidence.
          </h3>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Consistent outcomes built on classroom structure
          </span>
        </div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EVIDENCE_REASONS.map((item) => (
            <div key={item.label} className="border-l-2 border-ink pl-3.5">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                {item.metric}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-ink">
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-charcoal">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
