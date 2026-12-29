import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

const navItems = [
  { href: "/services", label: "Services" },
  { href: "/team", label: "Team" },
  { href: "/new-patients", label: "New Patients" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}>
          <span className="brand-mark" aria-hidden="true" />
          <span>{SITE_NAME}</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="btn btn-primary btn-sm">
          Request a Visit
        </Link>
      </div>
    </header>
  );
}
