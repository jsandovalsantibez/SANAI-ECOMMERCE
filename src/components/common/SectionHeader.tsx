interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <header className="mb-6 flex flex-col gap-3">
      {eyebrow ? (
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-700">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-3xl font-black leading-tight text-slate-950 sm:text-4xl">{title}</h2>
      <p className="max-w-2xl text-sm text-slate-600 sm:text-base">{subtitle}</p>
    </header>
  );
}
