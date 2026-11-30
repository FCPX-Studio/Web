/** FAQ en accordéon natif (<details>) : accessible et sans JavaScript. */
export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="border-t border-border">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-[19px] font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
            {item.question}
            <span aria-hidden="true" className="text-2xl font-light text-fg-muted transition-transform duration-300 group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-[680px] pb-6 text-fg-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
