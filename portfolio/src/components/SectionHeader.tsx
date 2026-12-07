type SectionHeaderProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ index, eyebrow, title, description }: SectionHeaderProps) {
  return (
    <header className="section-heading" data-reveal>
      <div className="section-heading__label">
        <span>{index}</span>
        <span>{eyebrow}</span>
      </div>
      <div className="section-heading__content">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </header>
  );
}