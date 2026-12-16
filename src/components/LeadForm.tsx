"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { SITE_CONFIG, getPhoneHref } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { boardsForGrade } from "@/lib/enquiry-boards.js";

interface LeadFormProps {
  defaultClass?: string;
  defaultBoard?: string;
  sourcePage?: string;
  compact?: boolean;
  variant?: "inline" | "dialog";
}

interface FormState {
  parentName: string;
  parentMobile: string;
  studentClass: string;
  board: string;
  message: string;
  consent: boolean;
}

const CLASSES = [
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
];

function boardForGrade(board: string, grade: number) {
  const boards = boardsForGrade(grade);
  if (boards.includes(board)) return board;
  if (["ICSE / ISC", "ICSE", "ISC"].includes(board)) {
    return boards.find((option) => option === "ICSE" || option === "ISC") ?? "";
  }
  if (["Maharashtra State Board", "Maharashtra HSC"].includes(board)) {
    return boards.find((option) => option.startsWith("Maharashtra")) ?? "";
  }
  return "";
}

export function LeadForm({
  defaultClass = "",
  defaultBoard = "",
  sourcePage = "/",
  compact = false,
  variant = "inline",
}: LeadFormProps) {
  const id = useId();
  const inDialog = variant === "dialog";
  const [form, setForm] = useState<FormState>({
    parentName: "",
    parentMobile: "",
    studentClass: defaultClass,
    board: defaultClass ? boardForGrade(defaultBoard, Number(defaultClass.split(" ")[1])) : defaultBoard,
    message: "",
    consent: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const previousRequest = useRef<{ id: string; body: string } | null>(null);
  const grade = Number(form.studentClass.split(" ")[1]);
  const boards = boardsForGrade(grade);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    duplicate: boolean;
  } | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting || successInfo) return;

    const website = new FormData(e.currentTarget).get("website");
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const resolvedSourcePage =
        sourcePage && sourcePage !== "/"
          ? sourcePage
          : typeof window !== "undefined" && window.location?.pathname
            ? window.location.pathname
            : sourcePage;
      const body = JSON.stringify({
        parentName: form.parentName.trim(),
        phone: form.parentMobile.trim(),
        grade,
        board: form.board,
        message: form.message.trim(),
        consent: form.consent,
        website: typeof website === "string" ? website : "",
        sourcePage: resolvedSourcePage,
      });
      if (previousRequest.current?.body !== body) {
        previousRequest.current = { id: crypto.randomUUID(), body };
      }
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": previousRequest.current.id,
        },
        body,
      });

      const data = (await res.json()) as {
        error?: string;
        id?: string;
        fields?: Record<string, string>;
      };

      if (!res.ok || !data.id) {
        setErrorMsg(
          Object.values(data.fields ?? {})[0] || data.error ||
            "Please check the required details and try submitting again."
        );
        return;
      }

      if (res.status === 201) {
        trackEvent("generate_lead", {
          student_class: form.studentClass,
          board: form.board,
          source_page: sourcePage,
        });
      }

      setSuccessInfo({ duplicate: res.status === 200 });
    } catch {
      setErrorMsg(
        "Unable to reach the server right now. Please call +91 91758 91704 or try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (successInfo) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={inDialog ? "rounded-2xl border border-hairline bg-accent-soft p-4 sm:p-5" : "border border-ink bg-canvas p-6 sm:p-8"}
      >
        <div className="flex items-start gap-3.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center bg-ink text-sm font-semibold text-canvas"
          >
            ✓
          </span>
          <div>
            <h3 className="text-xl font-semibold text-ink sm:text-2xl">
              {successInfo.duplicate
                ? "Enquiry Already Logged"
                : "Admission Enquiry Received"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal">
              {successInfo.duplicate
                ? `Your enquiry for ${form.studentClass} (${form.board}) is already on record with Equbal Classes. ${SITE_CONFIG.responseSla}`
                : `Thank you for contacting Equbal Classes. ${SITE_CONFIG.responseSla} We will share available batch details and answer your questions.`}
            </p>
            <button
              type="button"
              onClick={() => {
                previousRequest.current = null;
                setSuccessInfo(null);
                setForm((prev) => ({
                  ...prev,
                  message: "",
                }));
              }}
              className="mt-5 border border-hairline px-4 py-2.5 text-xs font-medium text-ink hover:border-ink"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={inDialog ? "admission-form" : "border border-hairline bg-canvas p-5 sm:p-8"}
    >
      <div className="absolute -left-[10000px] size-px overflow-hidden" aria-hidden="true">
        <label>
          Leave this blank
          <input name="website" type="text" autoComplete="off" tabIndex={-1} />
        </label>
      </div>
      {!compact && (
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-hairline pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Admission Enquiry
            </p>
            <h3 className="mt-1 text-xl font-semibold text-ink sm:text-2xl">
              Enquire for Admission
            </h3>
          </div>
          <span className="text-xs font-medium text-muted">
            {SITE_CONFIG.responseSla}
          </span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="mb-5 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          {errorMsg}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={id + "-parentName"}
            className="block text-xs font-semibold uppercase tracking-wide text-ink"
          >
            Parent Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={id + "-parentName"}
            name="parentName"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            value={form.parentName}
            onChange={(e) => setForm({ ...form, parentName: e.target.value })}
            placeholder="e.g. Rajesh Kulkarni"
            className="mt-1.5 w-full border border-hairline bg-stone/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:bg-canvas focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={id + "-parentMobile"}
            className="block text-xs font-semibold uppercase tracking-wide text-ink"
          >
            Mobile Number <span aria-hidden="true">*</span>
          </label>
          <input
            id={id + "-parentMobile"}
            name="parentMobile"
            type="tel"
            inputMode="tel"
            required
            maxLength={28}
            autoComplete="tel"
            value={form.parentMobile}
            onChange={(e) => setForm({ ...form, parentMobile: e.target.value })}
            placeholder="Mobile number with 10 digits"
            className="mt-1.5 w-full border border-hairline bg-stone/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:bg-canvas focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={id + "-studentClass"}
            className="block text-xs font-semibold uppercase tracking-wide text-ink"
          >
            Student&apos;s Class <span aria-hidden="true">*</span>
          </label>
          <select
            id={id + "-studentClass"}
            name="studentClass"
            required
            value={form.studentClass}
            onChange={(e) => {
              const studentClass = e.target.value;
              setForm((current) => ({
                ...current,
                studentClass,
                board: boardForGrade(current.board, Number(studentClass.split(" ")[1])),
              }));
            }}
            className="mt-1.5 w-full border border-hairline bg-stone/60 px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
          >
            <option value="">Select Class (7th to 12th)</option>
            {CLASSES.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={id + "-board"}
            className="block text-xs font-semibold uppercase tracking-wide text-ink"
          >
            Education Board <span aria-hidden="true">*</span>
          </label>
          <select
            id={id + "-board"}
            name="board"
            required
            disabled={!boards.length}
            value={boards.length ? form.board : ""}
            onChange={(e) => setForm({ ...form, board: e.target.value })}
            className="mt-1.5 w-full border border-hairline bg-stone/60 px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:bg-canvas focus:outline-none"
          >
            <option value="">{boards.length ? "Select Board" : "Select a class first"}</option>
            {boards.map((b) => (
              <option key={b} value={b}>
                {b.startsWith("Maharashtra") ? "Maharashtra Board" : b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor={id + "-message"}
          className="block text-xs font-semibold uppercase tracking-wide text-ink"
        >
          Academic Concern or Question{" "}
          <span className="font-normal normal-case text-muted">(Optional)</span>
        </label>
        <textarea
          id={id + "-message"}
          name="message"
          rows={3}
          maxLength={500}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share current topics, exam worries, or batch preference..."
          className="mt-1.5 w-full border border-hairline bg-stone/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-ink focus:bg-canvas focus:outline-none"
        />
      </div>

      <div className="mt-4 flex items-start gap-2.5">
        <input
          id={id + "-consent"}
          name="consent"
          type="checkbox"
          required
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          className="mt-1 h-4 w-4 accent-ink"
        />
        <label htmlFor={id + "-consent"} className="text-xs leading-relaxed text-muted">
          I agree to Equbal Classes contacting me by phone regarding
          admission, batch availability, and fees.
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="w-full cursor-pointer bg-ink px-6 py-3.5 text-sm font-semibold tracking-wide text-canvas transition-colors hover:bg-charcoal disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting ? "Submitting..." : "Enquire for Admission"}
        </button>

        <a
          href={getPhoneHref()}
          onClick={() =>
            trackEvent("phone_click", { location: "form_footer" })
          }
          className="text-xs font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
        >
          Call {SITE_CONFIG.phoneDisplay}
        </a>
      </div>

      {!inDialog && (
        <p className="mt-3 text-[11px] text-muted">
          {SITE_CONFIG.responseSla} · {SITE_CONFIG.timings.weekdays}
        </p>
      )}
    </form>
  );
}
