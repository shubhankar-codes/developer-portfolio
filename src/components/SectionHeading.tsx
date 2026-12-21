type SectionHeadingProps = {
  number: string;
  title: string;
  subtitle?: string;
  id: string;
};

export default function SectionHeading({
  number,
  title,
  subtitle,
  id,
}: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <div className="section-heading-top">
        <span
          className="section-number"
          aria-hidden="true"
        >
          {number}
        </span>
        <h2 id={id}>
          {title}
        </h2>
      </div>

      {subtitle && (
        <p className="section-subtitle">
          {subtitle}
        </p>
      )}
    </header>
  );
}