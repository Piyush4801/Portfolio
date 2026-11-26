import { Reveal } from './Reveal';

export const SectionHeading = ({ eyebrow, title, subtitle, align = 'left' }) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <Reveal className={`max-w-2xl mb-12 ${alignment}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line bg-canvas-card/70 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-purple" />
          <span className="font-mono text-xs tracking-wider uppercase text-ink-secondary">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-ink-secondary leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
};
