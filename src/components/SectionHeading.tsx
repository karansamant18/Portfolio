interface Props {
  id: string;
  number: string;
  title: string;
}

export function SectionHeading({ id, number, title }: Props) {
  return (
    <h2
      id={id}
      className="mb-10 font-mono text-[13px] font-normal uppercase tracking-[0.06em] text-soft"
    >
      <span>{number}</span> — {title}
    </h2>
  );
}
