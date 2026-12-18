import { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  AirplayIcon,
  Home,
  Info,
  BookOpen,
  Briefcase,
  Image,
  FileText,
  Phone,
  ChevronDown,
  GraduationCap,
  ShoppingBag,
  Utensils,
  Building2,
} from "lucide-react";
import LOGO from "../../assates/digitalindan-logo.png";

const BUSINESS_SUBDOMAINS = [
  {
    label: "GIS & IT",
    tagline: "GIS services, mapping, IT solutions, industries served, project enquiries.",
    href: "https://www.digitalindian.co.in/",
    icon: AirplayIcon,
  },
  {
    label: "Skill Academy",
    tagline: "Skills. Opportunities. Employability.",
    to: "/courses",
    icon: GraduationCap,
  },
  {
    label: "Bengal Creations",
    tagline: "Celebrating Craft. Connecting Markets.",
    href: "https://bengalcreations.in/",
    icon: ShoppingBag,
  },
  {
    label: "Tiffin HUB",
    tagline: "Good Food. Everyday Convenience.",
    href: "https://www.tiffinhub.shop/",
    icon: Utensils,
  },
  {
    label: "DigitalIndian Hospitality",
    tagline: "Stay. Travel. Experience.",
    to: "/hospitality",
    icon: Building2,
  },
];

const LINKS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "About", icon: Info },
  // { to: "/courses", label: "Courses", icon: BookOpen },
  {
    to: "/courses",
    label: "Business",
    icon: BookOpen,
    children: BUSINESS_SUBDOMAINS,
  },
  { to: "/Impact", label: "Our Impact", icon: BookOpen },
  { to: "/placements", label: "Career", icon: Briefcase },
  { to: "/gallery", label: "Gallery", icon: Image },
  // { to: "/blog", label: "Blog", icon: FileText },
  { to: "/investors", label: "Investors", icon: FileText },
  { to: "/contact", label: "Contact", icon: Phone },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [businessOpen, setBusinessOpen] = useState(false);
  const [mobileBusinessOpen, setMobileBusinessOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();
  const dark = pathname === "/";

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setBusinessOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setBusinessOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-50 border-b bg-white border-gray-100">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 md:h-20">
        <Link
          to="/"
          className={`font-bold text-xl ${dark ? "text-white" : "text-gray-900"}`}
        >
          <img src={LOGO} alt="Logo" className="h-12 md:h-14 w-auto inline-block mr-1" />
          {/* <span className="text-blue-500">DigitalIndian Skillacademy</span> */}
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => {
            if (l.children) {
              return (
                <div
                  key={l.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setBusinessOpen(true)}
                  onMouseLeave={() => setBusinessOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setBusinessOpen((v) => !v)}
                    aria-expanded={businessOpen}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1 ${
                      businessOpen
                        ? "text-blue-600 bg-blue-50/60"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {l.label}
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-200 ${
                        businessOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {businessOpen && (
                    <div className="absolute left-0 top-full pt-2 w-72 z-50">
                      <div className="rounded-xl border border-gray-100 bg-white shadow-lg p-2">
                        {l.children.map((sub) => {
                          const SubIcon = sub.icon;
                          const content = (
                            <>
                              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                <SubIcon size={16} />
                              </span>
                              <span>
                                <span className="block text-sm font-semibold text-gray-900">
                                  {sub.label}
                                </span>
                                <span className="block text-xs text-gray-500">
                                  {sub.tagline}
                                </span>
                              </span>
                            </>
                          );

                          return sub.href ? (
                            <a
                              key={sub.label}
                              href={sub.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setBusinessOpen(false)}
                              className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-blue-50/60"
                            >
                              {content}
                            </a>
                          ) : (
                            <Link
                              key={sub.label}
                              to={sub.to}
                              onClick={() => setBusinessOpen(false)}
                              className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-blue-50/60"
                            >
                              {content}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${isActive
                    ? "text-blue-500 bg-blue-50/10"
                    : "text-gray-600 hover:text-gray-900"
                  }`
                }
              >
                {l.label}
              </NavLink>
            );
          })}
          <a href="https://lms.digitalindian.org" className="btn-primary text-xs">
            Login
          </a>
        </div>

        {/* <div className="hidden md:flex items-center gap-3">
          <Link to="/contact" className="btn-primary text-xs">Free Counselling</Link>
        </div> */}

        <button
          onClick={() => setOpen((o) => !o)}
          className={`md:hidden p-2 rounded ${"text-gray-700"}`}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div
          className={`md:hidden border-t ${dark ? "bg-slate-900 border-slate-700" : "bg-white border-gray-100"}`}
        >
          {LINKS.map((l) => {
            const LinkIcon = l.icon;

            if (l.children) {
              return (
                <div
                  key={l.label}
                  className={`border-b ${dark ? "border-slate-700" : "border-gray-50"}`}
                >
                  <button
                    type="button"
                    onClick={() => setMobileBusinessOpen((v) => !v)}
                    className={`w-full px-4 py-3 text-sm font-medium flex items-center justify-between ${
                      dark ? "text-slate-300" : "text-gray-700"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {LinkIcon && <LinkIcon size={18} />}
                      {l.label}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-200 ${
                        mobileBusinessOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {mobileBusinessOpen && (
                    <div className={dark ? "bg-slate-800/70 pb-2" : "bg-gray-50 pb-2"}>
                      {l.children.map((sub) => {
                        const SubIcon = sub.icon;
                        const itemClass = `pl-9 pr-4 py-2.5 text-sm flex items-center gap-2.5 ${
                          dark
                            ? "text-slate-300 hover:text-white"
                            : "text-gray-700 hover:text-blue-600"
                        }`;

                        return sub.href ? (
                          <a
                            key={sub.label}
                            href={sub.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpen(false)}
                            className={itemClass}
                          >
                            <SubIcon size={16} />
                            <span>{sub.label}</span>
                          </a>
                        ) : (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            onClick={() => setOpen(false)}
                            className={itemClass}
                          >
                            <SubIcon size={16} />
                            <span>{sub.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 text-sm font-medium border-b flex items-center gap-2 ${dark ? "border-slate-700" : "border-gray-50"
                  } ${isActive
                    ? "text-blue-500"
                    : dark
                      ? "text-slate-300"
                      : "text-gray-700"
                  }`
                }
              >
                {LinkIcon && <LinkIcon size={18} />}
                {l.label}
              </NavLink>
            );
          })}
          <div className="p-4">
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="btn-primary w-full text-center block"
            >
              Free Counselling
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
