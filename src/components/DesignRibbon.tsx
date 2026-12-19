interface DesignRibbonProps {
  items: string[];
  ariaLabel: string;
}

function RibbonRow({
  items,
  duplicate = false,
}: {
  items: string[];
  duplicate?: boolean;
}) {
  return (
    <div
      className="flex shrink-0 items-center gap-8 pr-8"
      aria-hidden={duplicate || undefined}
    >
      {items.map((item) => (
        <span
          key={`${duplicate ? 'dup' : 'orig'}-${item}`}
          className="inline-flex items-center gap-8 whitespace-nowrap font-serif text-[1.02rem] tracking-tight text-navy/85 dark:text-cream/85"
        >
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-gold"
          />
        </span>
      ))}
    </div>
  );
}

export function DesignRibbon({ items, ariaLabel }: DesignRibbonProps) {
  return (
    <div
      dir="ltr"
      aria-label={ariaLabel}
      className="marquee-container overflow-hidden border-y border-navy/12 bg-sand/35 py-3.5 dark:border-sand/14 dark:bg-navy-soft/65"
    >
      <div className="marquee-track">
        <RibbonRow items={items} />
        <RibbonRow items={items} duplicate />
      </div>
    </div>
  );
}
