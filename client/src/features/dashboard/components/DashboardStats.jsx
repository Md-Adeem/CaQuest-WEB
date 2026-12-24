import { HiOutlineAcademicCap, HiOutlineChartBar, HiOutlineClipboardCheck, HiOutlineCreditCard } from "react-icons/hi";
import { IconTile, Surface } from "../../../shared/components/DesignSystem";
import { LEVELS } from "../../../shared/utils/constants";

export default function DashboardStats({ user, stats }) {
  const activePlans = user?.activeSubscriptions?.filter((sub) => new Date(sub.expiresAt) > new Date()).length || 0;
  const metrics = [
    { label: "Active level", value: LEVELS[user?.selectedLevel]?.name || "Choose a level", icon: HiOutlineAcademicCap },
    { label: "Active subscriptions", value: activePlans, icon: HiOutlineCreditCard },
    { label: "Questions attempted", value: stats ? stats.overall?.totalAttempted || 0 : "—", icon: HiOutlineClipboardCheck },
    { label: "Accuracy", value: stats ? (stats.overall?.accuracy || 0) + "%" : "—", icon: HiOutlineChartBar },
  ];

  return (
    <dl className="cq-dashboard-metrics">
      {metrics.map((metric) => (
        <Surface key={metric.label}>
          <dt><IconTile><metric.icon /></IconTile><span>{metric.label}</span></dt>
          <dd>{metric.value}</dd>
        </Surface>
      ))}
    </dl>
  );
}
