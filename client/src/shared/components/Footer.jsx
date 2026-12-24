import { Link } from "react-router-dom";
import { LEVELS } from "../utils/constants";

const groups = [
  { label: "Explore", links: [{ to: "/dashboard", label: "Dashboard" }, { to: "/subscriptions", label: "Pricing" }, { to: "/leaderboard", label: "Leaderboard" }] },
  { label: "CA levels", links: Object.values(LEVELS).map(({ id, name }) => ({ to: "/subjects/" + id, label: name })) },
  { label: "CAQuest", links: [{ to: "/about", label: "About" }, { to: "/blog", label: "Blog" }, { to: "/faq", label: "FAQs" }, { to: "/contact", label: "Contact" }] },
];

export default function Footer() {
  return (
    <footer className="cq-footer">
      <div className="cq-wrap">
        <div className="cq-footer-grid">
          <div>
            <Link to="/" className="cq-wordmark" aria-label="CAQuest home">
              <img src="/logo.png" alt="CAQuest" />
            </Link>
            <p>Chapter-wise preparation for CA Foundation, Intermediate, and Final.</p>
            <address>
              <a href="mailto:helpcaquest@gmail.com">helpcaquest@gmail.com</a>
              <a href="tel:+916203793113">+91 6203793113</a>
              <span>Ahmedabad, Gujarat, India</span>
            </address>
          </div>
          {groups.map((group) => (
            <nav key={group.label} aria-label={group.label}>
              <h2>{group.label}</h2>
              {group.links.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
            </nav>
          ))}
        </div>
        <div className="cq-footer-base">
          <p>© {new Date().getFullYear()} CAQuest. All rights reserved.</p>
          <Link to="/about">Terms, privacy, and refunds</Link>
        </div>
      </div>
    </footer>
  );
}
