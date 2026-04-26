interface PageHeaderProps {
  label?   : string;
  title    : string;
  subtitle?: string;
}

export function PageHeader({ label, title, subtitle }: PageHeaderProps) {
  return (
    <div className="animate-fade-up">
      {label && <p className="section-label mb-2 text-primary">{label}</p>}
      <h1
        className="text-3xl font-bold tracking-tight md:text-4xl"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-muted-foreground">{subtitle}</p>
      )}
      <div className="gold-rule mt-4" />
    </div>
  );
}