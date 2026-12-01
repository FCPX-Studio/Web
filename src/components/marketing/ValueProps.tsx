import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

/** Propositions de valeur : 4 blocs courts (icône, titre, texte), centrés sur mobile (une colonne). */
export function ValueProps({ items }: { items: { icon: IconName; title: string; text: string }[] }) {
  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Reveal key={item.title} className="max-sm:text-center">
          <Icon name={item.icon} className="mb-4 text-accent max-sm:mx-auto" />
          <h3 className="mb-2 text-[21px] font-semibold tracking-tight">{item.title}</h3>
          <p className="text-fg-muted">{item.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
