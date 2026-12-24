import { useState } from "react";
import { useSubscription } from "../hooks/useSubscription";
import PlanCard from "../components/PlanCard";
import { CardGridShimmer } from "../../../shared/components/Shimmer";
import EmptyState from "../../../shared/components/EmptyState";
import { FAQList, PageHeading } from "../../../shared/components/DesignSystem";
import { LEVELS } from "../../../shared/utils/constants";
import SEO from "../../../shared/components/SEO";
import "./SubscriptionPage.css";

const planFAQs = [
  { question: "How does payment verification work?", answer: "Submit your UPI transaction reference after you pay. An admin reviews the payment before your subscription is activated." },
  { question: "Can I change my subscription later?", answer: "You can purchase a plan for another CA level when it is available. Check the current offers above." },
  { question: "What payment methods are accepted?", answer: "CAQuest currently accepts UPI payments." },
];

export default function SubscriptionPage() {
  const [selectedLevel, setSelectedLevel] = useState("foundation");
  const { plans, loading } = useSubscription(selectedLevel);
  const pricingSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "CA Exam Subscription Plans | CAQuest",
    description: "CAQuest subscription plans for Foundation, Intermediate and Final.",
    ...(plans.length ? {
      offers: {
        "@type": "AggregateOffer", priceCurrency: "INR", offerCount: plans.length,
        lowPrice: Math.min(...plans.map((plan) => plan.price)),
        highPrice: Math.max(...plans.map((plan) => plan.price)),
      },
    } : {}),
  };

  return (
    <div className="cq-page">
      <SEO title="Pricing and Subscription Plans" description="Compare current subscription plans for CA Foundation, Intermediate, and Final." schema={pricingSchema} />
      <PageHeading title="Find your study plan." description="Compare the current plans, durations, and access options for your CA level." />
      <div className="cq-tabs mb-6" role="group" aria-label="Filter plans by CA level">
        <button type="button" className="cq-tab" aria-pressed={!selectedLevel} onClick={() => setSelectedLevel(null)}>All plans</button>
        {Object.values(LEVELS).map((level) => (
          <button key={level.id} type="button" className="cq-tab" aria-pressed={selectedLevel === level.id} onClick={() => setSelectedLevel(level.id)}>
            {level.name}
          </button>
        ))}
      </div>
      {loading ? <CardGridShimmer count={3} /> : plans.length ? (
        <div className="cq-plan-grid">{plans.map((plan) => <PlanCard key={plan._id} plan={plan} />)}</div>
      ) : <EmptyState title="No plans to show" description="Select another CA level to see its available plans." />}
      <section className="mt-12 max-w-3xl" aria-labelledby="subscription-faq-title">
        <h2 id="subscription-faq-title" className="text-2xl font-bold mb-4">Questions about subscriptions</h2>
        <FAQList items={planFAQs} />
      </section>
    </div>
  );
}
