import { Picture, Button } from "./ui";
import type { Lines } from "@/content/fieldbook";
export function Ledger({
  title,
  intro,
  rows,
}: {
  title: string;
  intro: string;
  rows: Lines;
}) {
  return (
    <section className="folio ledger" data-motion="caliper">
      <header>
        <span className="caliper-rule" aria-hidden="true" />
        <h2>{title}</h2>
        <p>{intro}</p>
      </header>
      <dl>
        {rows.map(([term, body]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
export function Bench({
  title,
  body,
  image,
  alt,
  href,
  link,
  quote = false,
}: {
  title: string;
  body: string;
  image: string;
  alt: string;
  href?: string;
  link?: string;
  quote?: boolean;
}) {
  return (
    <section className="folio bench" data-motion="inspection">
      <figure>
        <Picture src={image} alt={alt} />
      </figure>
      <div>
        <span className="inspection-rule" aria-hidden="true" />
        <h2>{title}</h2>
        {quote ? <blockquote>“{body}”</blockquote> : <p>{body}</p>}
        {href && link && <Button href={href}>{link}</Button>}
      </div>
    </section>
  );
}
export function Pair({
  title,
  left,
  right,
}: {
  title: string;
  left: [string, string];
  right: [string, string];
}) {
  return (
    <section className="folio notes-pair">
      <h2>{title}</h2>
      <div>
        {[left, right].map(([heading, body]) => (
          <article key={heading}>
            <h3>{heading}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Ticket({
  title,
  body,
  href,
  link,
}: {
  title: string;
  body: string;
  href?: string;
  link?: string;
}) {
  return (
    <section className="folio ticket">
      <h2>{title}</h2>
      <div>
        <p>{body}</p>
        {href && link && (
          <a className="text-link" href={href}>
            {link} ↗
          </a>
        )}
      </div>
    </section>
  );
}
