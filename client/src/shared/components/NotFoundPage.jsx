import { Button, PageHeading } from "./DesignSystem";

export default function NotFoundPage() {
  return (
    <div className="cq-page text-center" style={{ minHeight: "55vh", alignContent: "center" }}>
      <p className="cq-eyebrow mb-2">404</p>
      <PageHeading title="Page not found." />
      <div className="flex flex-wrap gap-3 justify-center">
        <Button variant="secondary" onClick={() => window.history.back()}>Go back</Button>
        <Button to="/">Go to homepage</Button>
      </div>
    </div>
  );
}
