import { Icon } from "./icon";

export function ContactRow({
  label,
  href,
  value,
}: {
  label: string;
  href?: string;
  value?: string;
}) {
  const content = (
    <>
      <span className="contact-row__label">{label}</span>
      {value && <span className="contact-row__value">{value}</span>}
    </>
  );
  if (!href) return <div className="contact-row">{content}</div>;

  const external = /^https?:\/\//.test(href);
  return (
    <a
      className="contact-row"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
      <Icon name="external" size={26} />
    </a>
  );
}
