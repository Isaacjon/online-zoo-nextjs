"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "./AuthProvider";

const FIGMA =
  "https://www.figma.com/file/lnK11foY8Aoa6oOlDXovVN/Online-ZOO-Project?node-id=0%3A1";

const NAV = [
  { href: "/", label: "ABOUT", match: (p: string) => p === "/" },
  { href: "/map", label: "MAP", match: (p: string) => p === "/map" },
  {
    href: "/animal",
    label: "ZOOS",
    match: (p: string) => p === "/animal" || p.startsWith("/animal?"),
  },
  { href: "/contact", label: "CONTACT US", match: (p: string) => p === "/contact" },
  { href: "/favorites", label: "FAVORITES", match: (p: string) => p === "/favorites" },
] as const;

function UserIcon() {
  return (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="0"
      viewBox="0 0 24 24"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <g id="User">
        <g>
          <path d="M17.438,21.937H6.562a2.5,2.5,0,0,1-2.5-2.5V18.61c0-3.969,3.561-7.2,7.938-7.2s7.938,3.229,7.938,7.2v.827A2.5,2.5,0,0,1,17.438,21.937ZM12,12.412c-3.826,0-6.938,2.78-6.938,6.2v.827a1.5,1.5,0,0,0,1.5,1.5H17.438a1.5,1.5,0,0,0,1.5-1.5V18.61C18.938,15.192,15.826,12.412,12,12.412Z" />
          <path d="M12,9.911a3.924,3.924,0,1,1,3.923-3.924A3.927,3.927,0,0,1,12,9.911Zm0-6.847a2.924,2.924,0,1,0,2.923,2.923A2.926,2.926,0,0,0,12,3.064Z" />
        </g>
      </g>
    </svg>
  );
}

function UserMenu({
  profile,
  signOut,
  variant,
}: {
  profile: ReturnType<typeof useAuth>["profile"];
  signOut: () => void;
  variant: "header" | "side";
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const wrapClass =
    variant === "header" ? "header__user-wrap" : "side-menu__user-wrap";

  return (
    <div className={wrapClass} ref={wrapRef}>
      <div className="header__user" id={`header-user-${variant}`}>
        <button
          type="button"
          className="header__user-btn"
          aria-label="User menu"
          aria-expanded={open}
          aria-haspopup="true"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((v) => !v);
          }}
        >
          {profile ? (
            <span className="header__user-name">{profile.name}</span>
          ) : null}
          <span className="header__user-icon">
            <UserIcon />
          </span>
        </button>
      </div>
      <div
        className={`header-user-popup${open ? " is-open" : ""}`}
        id={`header-user-popup-${variant}`}
        role="menu"
        aria-hidden={!open}
      >
        {profile ? (
          <>
            <div className="header-user-popup__profile">
              <p className="header-user-popup__label">Profile</p>
              <p className="header-user-popup__value">{profile.name}</p>
              <p className="header-user-popup__value">{profile.email}</p>
            </div>
            <button
              type="button"
              className="header-user-popup__sign-out"
              data-action="sign-out"
              onClick={() => {
                signOut();
                close();
              }}
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link
              href="/sign-in"
              className="header-user-popup__link"
              onClick={close}
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="header-user-popup__link"
              onClick={close}
            >
              Registration
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("side-menu-open");
    } else {
      document.body.classList.remove("side-menu-open");
    }
    return () => {
      document.body.classList.remove("side-menu-open");
    };
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="container header__container">
        <Link href="/" className="header__logo" aria-label="Online Zoo - Home">
          <img
            src="/assets/icons/online-zoo-logo.svg"
            alt="Online Zoo"
            className="header__logo-img"
            width={96}
            height={50}
          />
          <h1 className="visually-hidden">Online Zoo</h1>
        </Link>
        <nav className="header__nav" id="header-nav">
          <ul className="header__nav-list">
            {NAV.map(({ href, label, match }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`header__nav-link${match(pathname) ? " header__nav-link--active" : ""}`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={FIGMA}
                className="header__nav-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                DESIGN
              </a>
            </li>
          </ul>
        </nav>
        <div className="header__social">
          <a href="#" className="header__social-link" aria-label="YouTube" title="YouTube">
            <img
              src="/assets/icons/youtube.svg"
              alt=""
              className="header__social-icon"
              width={40}
              height={40}
            />
          </a>
          <a
            href="#"
            className="header__social-link"
            aria-label="Instagram"
            title="Instagram"
          >
            <img
              src="/assets/icons/instagram.svg"
              alt=""
              className="header__social-icon"
              width={40}
              height={40}
            />
          </a>
          <a
            href="#"
            className="header__social-link"
            aria-label="Facebook"
            title="Facebook"
          >
            <img
              src="/assets/icons/facebook.svg"
              alt=""
              className="header__social-icon"
              width={40}
              height={40}
            />
          </a>
        </div>
        <UserMenu profile={profile} signOut={signOut} variant="header" />
        <button
          type="button"
          className="header__hamburger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="side-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <img
            src="/assets/icons/hamburger.svg"
            alt=""
            className="header__hamburger-icon header__hamburger-icon--open"
            width={30}
            height={30}
          />
          <img
            src="/assets/icons/close-hamburger.svg"
            alt=""
            className="header__hamburger-icon header__hamburger-icon--close"
            width={30}
            height={29}
          />
        </button>
      </div>
      <div
        className={`side-menu${menuOpen ? " side-menu--open" : ""}`}
        id="side-menu"
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="side-menu__close"
          aria-label="Close menu"
          onClick={closeMenu}
        >
          <img src="/assets/icons/close-hamburger.svg" alt="" width={30} height={29} />
        </button>
        <UserMenu profile={profile} signOut={signOut} variant="side" />
        <nav className="side-menu__nav">
          <ul className="side-menu__nav-list">
            {NAV.map(({ href, label, match }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`side-menu__nav-link${match(pathname) ? " side-menu__nav-link--active" : ""}`}
                  onClick={closeMenu}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={FIGMA}
                className="side-menu__nav-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                DESIGN
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
