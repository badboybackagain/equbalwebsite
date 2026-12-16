"use client";

import { AdmissionLink } from "@/components/AdmissionDialog";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";

interface StoryPillar {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  parentNote: string;
  image: string;
  alt: string;
  wide?: boolean;
}

const STORY_PILLARS: StoryPillar[] = [
  {
    id: "concept-teaching",
    num: "01",
    title: "Teaching Built Around Concepts",
    subtitle: "Why before how",
    description:
      "Every chapter begins on the board with clear derivation and visual logic so students stop relying on fragile rote formulas.",
    parentNote: "Prevents confusion when board questions twist textbook wording.",
    image: "/images/classroom/story-concept-teaching.webp",
    alt: "Equbal Sir teaching Mathematics in the Kharadi classroom beside students at wooden desks",
  },
  {
    id: "individual-attention",
    num: "02",
    title: "Individual Attention",
    subtitle: "Up to 20 students per batch",
    description:
      "In smaller batches, Equbal Sir can review each student’s written steps, spot sign errors, and check their rough work.",
    parentNote: "Quieter students get noticed and encouraged every single week.",
    image: "/images/classroom/story-individual-focus.webp",
    alt: "Students solving Mathematics problems independently under individual supervision at Equbal Classes",
  },
  {
    id: "doubt-solving",
    num: "03",
    title: "Open Doubt Solving",
    subtitle: "Weekdays and Free Sunday 10 AM to 2 PM",
    description:
      "Questions are welcomed without hesitation in class, backed by dedicated Free Sunday extra classes for unresolved chapters.",
    parentNote: "No student carries an unclear concept into the following week.",
    image: "/images/classroom/story-doubt-solving.webp",
    alt: "Students discussing and clarifying Mathematics exercises together in a supportive Kharadi classroom",
  },
  {
    id: "weekly-testing",
    num: "04",
    title: "Weekly Tests and Chapter Assessments",
    subtitle: "Consistent measurement",
    description:
      "Regular written assessments keep previous chapters sharp and expose learning gaps long before school term exams arrive.",
    parentNote: "Parents can follow their child’s progress throughout the year.",
    image: "/images/classroom/story-weekly-testing.webp",
    alt: "Focused batch writing a weekly Mathematics assessment in Equbal Classes Kharadi",
  },
  {
    id: "mentorship",
    num: "05",
    title: "Mentorship, Discipline & Exam Confidence",
    subtitle: "15 years guiding Classes 7 to 12",
    description:
      "From building basic algebra confidence in Class 7 to executing three hour Class 10 and 12 board papers calmly, students grow with steady guidance and genuine accountability.",
    parentNote: "64 listed 90%+ Class 10 Board achievers across 2022 to 2026.",
    image: "/images/classroom/story-mentorship-group.webp",
    alt: "Equbal Sir with senior students inside Equbal Classes classroom in Kharadi, Pune",
    wide: true,
  },
];

export function ClassroomStorySection() {
  const [activeId, setActiveId] = useState<string>("concept-teaching");
  const activePillar =
    STORY_PILLARS.find((p) => p.id === activeId) || STORY_PILLARS[0];

  const topRow = STORY_PILLARS.slice(0, 3);
  const bottomLeft = STORY_PILLARS[3];
  const bottomWide = STORY_PILLARS[4];

  return (
    <div className="space-y-8">
      {/* Interactive Chapter Progress Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-hairline py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {STORY_PILLARS.map((pillar) => {
            const active = pillar.id === activeId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-ink text-canvas"
                    : "bg-stone text-charcoal hover:text-ink"
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] opacity-75">
                  {pillar.num}
                </span>
                {pillar.title}
              </button>
            );
          })}
        </div>
        <p className="text-xs font-medium text-muted">
          Parent benefit:{" "}
          <span className="text-ink">{activePillar.parentNote}</span>
        </p>
      </div>

      {/* Top Row: 3 Pillars */}
      <div className="grid gap-6 md:grid-cols-3">
        {topRow.map((pillar, idx) => (
          <Reveal key={pillar.id} delayMs={idx * 70}>
            <article
              onMouseEnter={() => setActiveId(pillar.id)}
              onClick={() => setActiveId(pillar.id)}
              className={`story-card flex h-full cursor-pointer flex-col border bg-canvas p-4 sm:p-5 ${
                activeId === pillar.id ? "border-ink" : "border-hairline"
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                <Image
                  src={pillar.image}
                  alt={pillar.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 32vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Pillar {pillar.num}
                </span>
                <span className="font-mono text-[11px] text-muted">
                  {pillar.subtitle}
                </span>
              </div>
              <h3 className="mt-1.5 text-xl font-semibold text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                {pillar.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Bottom Asymmetrical Row: Pillar 04 (1 col) + Pillar 05 Wide Story Feature (2 cols) */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal delayMs={60}>
          <article
            onMouseEnter={() => setActiveId(bottomLeft.id)}
            onClick={() => setActiveId(bottomLeft.id)}
            className={`story-card flex h-full cursor-pointer flex-col border bg-canvas p-4 sm:p-5 ${
              activeId === bottomLeft.id ? "border-ink" : "border-hairline"
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-stone">
              <Image
                src={bottomLeft.image}
                alt={bottomLeft.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 32vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Pillar {bottomLeft.num}
              </span>
              <span className="font-mono text-[11px] text-muted">
                {bottomLeft.subtitle}
              </span>
            </div>
            <h3 className="mt-1.5 text-xl font-semibold text-ink">
              {bottomLeft.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal">
              {bottomLeft.description}
            </p>
          </article>
        </Reveal>

        <Reveal delayMs={120} className="lg:col-span-2">
          <article
            onMouseEnter={() => setActiveId(bottomWide.id)}
            onClick={() => setActiveId(bottomWide.id)}
            className={`story-card grid h-full cursor-pointer items-center gap-6 border bg-canvas p-4 sm:p-6 md:grid-cols-12 ${
              activeId === bottomWide.id ? "border-ink" : "border-hairline"
            }`}
          >
            <div className="relative aspect-[4/3] w-full min-w-0 overflow-hidden bg-stone md:col-span-7">
              <Image
                src={bottomWide.image}
                alt={bottomWide.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="flex min-w-0 flex-col justify-between md:col-span-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Pillar {bottomWide.num} · {bottomWide.subtitle}
                </span>
                <h3 className="mt-2 text-2xl font-semibold leading-snug text-ink">
                  {bottomWide.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal">
                  {bottomWide.description}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <AdmissionLink
                  className="bg-ink px-4 py-2.5 text-xs font-semibold text-canvas transition-colors hover:bg-charcoal"
                >
                  Enquire for Admission →
                </AdmissionLink>
                <Link
                  href="/results/"
                  className="border border-hairline px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
                >
                  Follow the Evidence
                </Link>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </div>
  );
}
