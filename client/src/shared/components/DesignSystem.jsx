import { Link } from "react-router-dom";
import { HiChevronDown } from "react-icons/hi";

export function Button({ to, href, variant = "primary", className = "", children, ...props }) {
  const classes = "cq-button cq-button--" + variant + " " + className;
  if (to != null) return <Link to={to} className={classes} {...props}>{children}</Link>;
  if (href) return <a href={href} className={classes} {...props}>{children}</a>;
  return <button type="button" className={classes} {...props}>{children}</button>;
}

export function Surface({ as = "div", className = "", children, ...props }) {
  const Tag = as;
  return <Tag className={"cq-surface " + className} {...props}>{children}</Tag>;
}

export function FormInput({ label, id, className = "", ...props }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input {...props} id={id} className={"input-field " + className} />
    </div>
  );
}

export function PageHeading({ title, description, as = "h1" }) {
  const Heading = as;
  return (
    <header className="cq-heading">
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
    </header>
  );
}

export function IconTile({ children }) {
  return <span className="cq-icon" aria-hidden="true">{children}</span>;
}

export function FAQList({ items }) {
  return (
    <div className="cq-faq">
      {items.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}<HiChevronDown aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
