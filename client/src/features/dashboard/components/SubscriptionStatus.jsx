import { LEVELS } from "../../../shared/utils/constants";
import { daysRemaining, formatDate } from "../../../shared/utils/helpers";
import Badge from "../../../shared/components/Badge";
import { Button, Surface } from "../../../shared/components/DesignSystem";

export default function SubscriptionStatus({ subscriptions }) {
  return (
    <Surface as="section" className="cq-dashboard-block">
      <h2>Subscription status</h2>
      {subscriptions?.length ? (
        <ul className="cq-subscription-list">
          {subscriptions.map((sub, index) => {
            const days = daysRemaining(sub.expiresAt);
            return (
              <li key={sub._id || index}>
                <div><strong>{LEVELS[sub.level]?.name}</strong><p className="cq-muted">Valid until {formatDate(sub.expiresAt)}</p></div>
                {days === 0 ? <Badge variant="danger">Expired</Badge> : <Badge variant={days <= 7 ? "warning" : "success"}>{days} days left</Badge>}
              </li>
            );
          })}
        </ul>
      ) : <p className="cq-muted">Choose a subscription to unlock your level’s question bank.</p>}
      <Button to="/subscriptions" variant="secondary" className="mt-4">View plans</Button>
    </Surface>
  );
}
