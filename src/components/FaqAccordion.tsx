export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="divide-y divide-hairline rounded-2xl border border-hairline bg-canvas">
      {items.map((item) => (
        <details key={item.question} className="group open:bg-stone/60 first:rounded-t-2xl last:rounded-b-2xl">
          <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_1.75rem] items-start gap-3 rounded-xl px-4 py-4 text-left text-base leading-snug font-semibold text-ink hover:bg-stone sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <span
              aria-hidden="true"
              className="grid size-7 place-items-center rounded-full bg-stone font-mono text-base leading-none text-muted transition-colors group-open:bg-accent-soft group-open:text-accent"
            >
              <span className="motion-safe:transition-transform group-open:rotate-45">+</span>
            </span>
          </summary>
          <p className="px-4 pb-4 text-sm leading-relaxed text-charcoal sm:pr-16 sm:pl-6">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
