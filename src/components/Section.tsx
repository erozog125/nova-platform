type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  copy?: string;
  children: React.ReactNode;
  className?: string;
};

export default function Section({
  id,
  eyebrow,
  title,
  copy,
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`section-space ${className}`}>
      <div className="container-nova">
        <div className="mb-10 sm:mb-14">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2 className="section-title">{title}</h2>
          {copy ? <p className="section-copy">{copy}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}