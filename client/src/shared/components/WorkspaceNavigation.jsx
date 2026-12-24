import { Link, useLocation } from "react-router-dom";
import {
  HiOutlineBookmark, HiOutlineBookOpen, HiOutlineChartBar, HiOutlineCreditCard,
  HiOutlineHome, HiOutlineStar, HiOutlineUser,
} from "react-icons/hi";

export function WorkspaceNavigation({ label, links }) {
  const { pathname, hash } = useLocation();
  return (
    <nav className="cq-workspace-nav" aria-label={label}>
      {links.map((item) => {
        const active = item.matches?.test(pathname) || item.to === (item.to.includes("#") ? pathname + hash : pathname);
        return (
          <Link key={item.to} to={item.to} className={active ? "active" : undefined} aria-current={active ? "page" : undefined}>
            <item.icon aria-hidden="true" />
            <span>{item.label}</span>
            {item.badge > 0 && <span className="cq-nav-count">{item.badge > 99 ? "99+" : item.badge}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

export function StudentSidebar({ level }) {
  const links = [
    { to: "/dashboard", label: "Overview", icon: HiOutlineHome },
    { to: level ? "/subjects/" + level : "/dashboard#study-levels", label: "Study library",
      icon: HiOutlineBookOpen, matches: /^\/(subjects|chapters|questions|quiz)\// },
    { to: "/progress", label: "Performance", icon: HiOutlineChartBar },
    { to: "/bookmarks", label: "Bookmarks", icon: HiOutlineBookmark },
    { to: "/leaderboard", label: "Leaderboard", icon: HiOutlineStar },
    { to: "/subscriptions", label: "Subscriptions", icon: HiOutlineCreditCard },
    { to: "/profile", label: "Profile", icon: HiOutlineUser },
  ];

  return (
    <aside className="cq-student-sidebar">
      <h2>Study workspace</h2>
      <WorkspaceNavigation label="Student workspace" links={links} />
    </aside>
  );
}
