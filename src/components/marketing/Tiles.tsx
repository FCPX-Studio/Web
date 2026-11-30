import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

/** Tuiles (cas d'usage) : icône teintée par la couleur produit, titre, texte. */
export function Tiles({ items }: { items: { title: string; text: string; icon?: IconName }[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Reveal key={item.title} className="rounded-[var(--radius-card)] bg-card p-8">
          {item.icon && <Icon name={item.icon} className="mb-4 size-7 text-product" />}
          <h3 className="mb-2 text-[21px] font-semibold tracking-tight">{item.title}</h3>
          <p className="text-fg-muted">{item.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
