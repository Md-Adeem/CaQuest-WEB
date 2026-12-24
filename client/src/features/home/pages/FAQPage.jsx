import { Button, FAQList, PageHeading } from "../../../shared/components/DesignSystem";
import SEO from "../../../shared/components/SEO";
import { faqs } from "../data/faqs";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function FAQPage() {
  return (
    <div className="cq-page max-w-4xl">
      <SEO title="Frequently Asked Questions" description="Find answers about CAQuest practice and subscriptions." schema={faqSchema} />
      <PageHeading title="Frequently asked questions." description="Find answers about study access, mock tests, and question explanations." />
      <FAQList items={faqs} />
      <div className="mt-6"><Button to="/contact" variant="secondary">Contact support</Button></div>
    </div>
  );
}
