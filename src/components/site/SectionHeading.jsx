export default function SectionHeading({ eyebrow, title, description, className = '' }) {
  return (
    <div className={className}>
      <p className="eyebrow flex items-center gap-3">
        <span className="h-px w-8 bg-primary/40" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-5 max-w-2xl font-display text-3xl leading-[1.1] tracking-tight text-foreground sm:text-4xl md:text-[2.7rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}