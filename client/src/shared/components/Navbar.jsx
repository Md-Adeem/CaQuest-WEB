import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  HiFire, HiMenu, HiMoon, HiSun, HiX,
} from "react-icons/hi";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { useTheme } from "../context/ThemeContext";
import { getInitials } from "../utils/helpers";
import { Button } from "./DesignSystem";
import SearchBar from "./SearchBar";

const publicLinks = [
  { to: "/#ca-levels", label: "CA levels" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQ" },
  { to: "/subscriptions", label: "Pricing" },
];

const studentLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/progress", label: "Progress" },
  { to: "/bookmarks", label: "Bookmarks" },
  { to: "/leaderboard", label: "Leaderboard" },
];

const landingLinks = [
  { to: "/#ca-levels", label: "Explore levels" },
  { to: "/#practice", label: "Practice" },
  { to: "/#study-tools", label: "Study tools" },
  { to: "/faq", label: "FAQ" },
  { to: "/subscriptions", label: "Pricing" },
];

function HeaderLinks({ links, onClick }) {
  const { pathname } = useLocation();
  return links.map(({ to, label }) =>
    to.includes("#") ? (
      pathname === to.split("#")[0] ? <a key={to} href={to.slice(to.indexOf("#"))} onClick={onClick}>{label}</a>
        : <Link key={to} to={to} onClick={onClick}>{label}</Link>
    ) : <NavLink key={to} to={to} onClick={onClick}>{label}</NavLink>
  );
}

export default function Navbar({ workspace }) {
  const { user, loading, logout } = useAuth();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const profile = useRef(null);
  useEffect(() => {
    function closeAccount(event) {
      if (profile.current?.open && !profile.current.contains(event.target)) profile.current.open = false;
    }
    document.addEventListener("pointerdown", closeAccount);
    return () => document.removeEventListener("pointerdown", closeAccount);
  }, []);
  const adminPage = pathname.startsWith("/admin");
  const mobileStudentLinks = user ? [
    ...studentLinks,
    { to: user.selectedLevel ? "/subjects/" + user.selectedLevel : "/dashboard#study-levels", label: "Study library" },
  ] : [];
  const profileLinks = [
    { to: "/profile", label: "My profile" },
    { to: "/subscriptions", label: "Subscriptions" },
    ...(user?.role === "admin" ? [{ to: "/admin", label: "Admin panel" }] : []),
    ...(adminPage ? [{ to: "/dashboard", label: "Student view" }] : []),
  ];

  function signOut() {
    logout();
    setMenuOpen(false);
    navigate("/login");
  }

  function handleEscape(event) {
    if (event.key !== "Escape") return;
    if (menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    } else if (profile.current?.open) {
      profile.current.open = false;
      profile.current.querySelector("summary").focus();
    }
  }

  return (
    <header className="cq-navbar" onKeyDown={handleEscape}>
      <div className="cq-wrap cq-navbar-row">
        <Link to="/" className="cq-wordmark" aria-label="CAQuest home">
          <img src="/logo.png" alt="CAQuest" />
        </Link>
        {user && !adminPage && <div className="cq-navbar-search"><SearchBar /></div>}
        {!loading && (!user || (!workspace && !adminPage)) && (
          <nav className="cq-navbar-links" aria-label="Main navigation">
            <HeaderLinks links={user ? studentLinks : pathname === "/" ? landingLinks : publicLinks} />
          </nav>
        )}
        <div className="cq-navbar-actions">
          {user?.role === "student" && user.currentStreak > 0 && (
            <span className="cq-streak" aria-label={user.currentStreak + " day streak"}>
              <HiFire aria-hidden="true" /> {user.currentStreak}
            </span>
          )}
          <button type="button" className="cq-icon-button" onClick={toggleDarkMode}
            aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}>
            {isDarkMode ? <HiSun aria-hidden="true" /> : <HiMoon aria-hidden="true" />}
          </button>
          {!loading && (user ? (
            <details ref={profile} className="cq-account">
              <summary aria-label="Account options">{getInitials(user.name)}</summary>
              <div className="cq-surface cq-account-menu">
                <p><strong>{user.name}</strong><span>{user.email}</span></p>
                <HeaderLinks links={profileLinks} onClick={() => { profile.current.open = false; }} />
                <button type="button" onClick={signOut}>Sign out</button>
              </div>
            </details>
          ) : (
            <div className="cq-nav-guest">
              <Link to="/login">Sign in</Link>
              <Button to="/register">Get started</Button>
            </div>
          ))}
          <button ref={menuButton} type="button" className="cq-icon-button cq-menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen} aria-controls="cq-mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <HiX aria-hidden="true" /> : <HiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="cq-mobile-nav" id="cq-mobile-nav" aria-label="Mobile navigation">
          {user && !adminPage && <SearchBar />}
          {!loading && (
            <>
              <HeaderLinks links={user ? [...mobileStudentLinks, ...profileLinks] : [...publicLinks, { to: "/login", label: "Sign in" }]}
                onClick={() => setMenuOpen(false)} />
              {user ? <button type="button" onClick={signOut}>Sign out</button> : <Button to="/register">Get started</Button>}
            </>
          )}
        </nav>
      )}
    </header>
  );
}
