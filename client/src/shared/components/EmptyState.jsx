import { Surface } from "./DesignSystem";

export default function EmptyState({ icon, title, description, action }) {
  return (
    <Surface className="cq-empty">
      {icon && <div className="cq-empty-icon" aria-hidden="true">{icon}</div>}
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action}
    </Surface>
  );
}
