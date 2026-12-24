import { HiOutlineAcademicCap } from "react-icons/hi";
import { Surface } from "../../../shared/components/DesignSystem";
import "./AuthLayout.css";

export default function AuthLayout({ title, description, children }) {
  return (
    <div className="cq-wrap cq-auth">
      <div className="cq-auth-visual">
        <img src="/caquest-study.jpg" alt="" fetchPriority="low" width="1000" height="667" />
        <div>
          <span><HiOutlineAcademicCap aria-hidden="true" /> CAQuest</span>
          <p>Make time for what matters.</p>
        </div>
      </div>
      <Surface className="cq-auth-panel">
        <header>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </header>
        {children}
      </Surface>
    </div>
  );
}
