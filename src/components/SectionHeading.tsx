import PortalHeading from './PortalHeading';

export default function SectionHeading({
  title,
  subtitle,
  className = '',
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-2xl text-center ${className}`}>
      <PortalHeading
        text={title}
        className="text-[28px] leading-tight text-heading md:text-[36px]"
      />
      <span
        className="mx-auto mt-3 block h-[3px] w-12 rounded-full bg-forest"
        aria-hidden="true"
      />
      {subtitle ? (
        <p className="mt-4 text-sm leading-relaxed text-body md:text-[15px]">{subtitle}</p>
      ) : null}
    </div>
  );
}
