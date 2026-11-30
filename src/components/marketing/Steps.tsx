/** Étapes numérotées (installation, workflow…). */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-8 sm:grid-cols-3">
      {items.map((item, i) => (
        <li key={item.title}>
          <span className="mb-4 grid size-8 place-items-center rounded-full border border-border text-sm font-semibold">{i + 1}</span>
          <h3 className="mb-1.5 text-[19px] font-semibold">{item.title}</h3>
          <p className="text-[15px] text-fg-muted">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}
