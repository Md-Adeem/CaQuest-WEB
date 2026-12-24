import { Button, Surface} from "../../../shared/components/DesignSystem";
import Badge from "../../../shared/components/Badge";
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LEVELS } from '../../../shared/utils/constants';
import { formatCurrency } from '../../../shared/utils/helpers';
import { HiCheck } from 'react-icons/hi';

const PlanCard = ({ plan }) => {
  const navigate = useNavigate();
  const levelInfo = LEVELS[plan.level];
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (!plan.tag) return;

    const updateTimer = () => {
      const now = new Date();
      const endOfDay = new Date(now);
      endOfDay.setHours(23, 59, 59, 999);
      
      const diff = endOfDay - now;
      if (diff <= 0) {
        setTimeLeft('00:00:00');
        return;
      }
      
      const h = Math.floor(diff / (1000 * 60 * 60)).toString().padStart(2, '0');
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
      const s = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0');
      
      setTimeLeft(`${h}:${m}:${s}`);
    };

    updateTimer();
    const timerId = setInterval(updateTimer, 1000);
    return () => clearInterval(timerId);
  }, [plan.tag]);

  const unavailable = plan.level === "intermediate" || plan.level === "final";

  return (
    <Surface as="article" className="cq-plan-card" data-popular={plan.isPopular || undefined}>
      <div className="cq-plan-meta">
        <span className="cq-eyebrow">{levelInfo?.name || plan.level}</span>
        {plan.isPopular && <Badge variant="primary">Recommended</Badge>}
      </div>
      <h2>{plan.name}</h2>
      <p className="cq-muted">{plan.durationLabel}</p>
      <div className="cq-plan-price">
        {plan.originalPrice && plan.originalPrice > plan.price && <del>{formatCurrency(plan.originalPrice)}</del>}
        <strong>{formatCurrency(plan.price)}</strong>
        {plan.price > 0 && <span> / {plan.duration} days</span>}
      </div>
      {plan.tag && <p className="cq-plan-offer">{plan.tag} {timeLeft && <time>{timeLeft}</time>}</p>}
      <ul className="cq-plan-features">
        {plan.features?.map((feature, index) => <li key={index}><HiCheck aria-hidden="true" />{feature}</li>)}
      </ul>
      <Button disabled={unavailable} onClick={() => { if (!unavailable) navigate("/payment/" + plan._id); }}>
        {unavailable ? "Integration pending" : "Choose this plan"}
      </Button>
    </Surface>
  );
};

export default PlanCard;
