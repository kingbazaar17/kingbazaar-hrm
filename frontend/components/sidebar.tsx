import { isValidElement, useEffect, useState, type ReactNode } from "react";
import { PanelLeftClose, PanelLeftOpen, ChevronDown, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import type { SidebarIcon, SidebarSection } from "../types/side.bar.item.type";
import { getSession } from "../helpers/get.session";
import { LogoutButton } from "./logout.button";

type SidebarProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  logo?: SidebarIcon;
  sections: SidebarSection[];
  activePath?: string;
};

type Session = Awaited<ReturnType<typeof getSession>>;

function Icon({ icon, className = "size-[19px]" }: { icon: SidebarIcon; className?: string }) {
  let content: ReactNode;

  if (isValidElement(icon)) {
    content = icon;
  } else if (typeof icon === "string") {
    content = <img src={icon} alt="" />;
  } else {
    const Component = icon;
    content = <Component className="size-full" />;
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center [&>img]:size-full [&>svg]:size-full ${className}`}
    >
      {content}
    </span>
  );
}

export function Sidebar({
  title,
  subtitle,
  logo,
  sections,
  activePath = "/",
}: SidebarProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [desktopExpanded, setDesktopExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<string[]>([]);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    getSession().then(setSession);
    const media = window.matchMedia("(max-width: 767px)");

    const handleChange = (event: MediaQueryList | MediaQueryListEvent) => {
      setIsMobile(event.matches);
      setMobileOpen(false);
      setDesktopExpanded(true);
    };

    handleChange(media);
    media.addEventListener("change", handleChange);

    return () => media.removeEventListener("change", handleChange);
  }, []);

  // Keep the group containing the current page open
  useEffect(() => {
    const parent = sections
      .flatMap((section) => section.items)
      .find((item) => item.children?.some((child) => child.href === activePath));

    if (parent) {
      setOpenGroups((prev) =>
        prev.includes(parent.name) ? prev : [...prev, parent.name]
      );
    }
    // Run on navigation only, so an inline `sections` array doesn't undo a manual close
  }, [activePath]);

  const expanded = isMobile ? mobileOpen : desktopExpanded;
  const closeMobileSidebar = () => setMobileOpen(false);

  const toggleGroup = (name: string) => {
    if (!isMobile && !desktopExpanded) {
      setDesktopExpanded(true);
      setOpenGroups((prev) => (prev.includes(name) ? prev : [...prev, name]));
      return;
    }

    setOpenGroups((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const brandMark = logo ? (
    <Icon icon={logo} className="size-5" />
  ) : (
    <span className="font-bold">
      {typeof title === "string" ? title.charAt(0).toUpperCase() : null}
    </span>
  );

  const markClass =
    "flex size-9 shrink-0 items-center justify-center rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-black";

  const iconButtonClass =
    "rounded-lg p-2 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-white";

  return (

    <>
      {/* Mobile backdrop */}
      {isMobile && mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeMobileSidebar}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[3px] transition-opacity md:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh flex-col overflow-hidden border-r border-blue-100/80 bg-white/95 shadow-[4px_0_30px_rgba(59,130,246,0.06)] backdrop-blur-xl ease-in-out dark:border-white/[0.08] dark:bg-[#0b1020]/95 dark:shadow-[4px_0_35px_rgba(0,0,0,0.25)] ${isMobile
            ? `w-[260px] transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`
            : `translate-x-0 transition-[width] duration-300 ${desktopExpanded ? "w-[260px]" : "w-[76px]"}`
          }`}
      >
        {/* Ambient glow */}
        <div className="pointer-events-none absolute -left-20 -top-20 size-48 rounded-full bg-blue-400/10 blur-[85px] dark:bg-blue-500/15" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 size-48 rounded-full bg-rose-400/10 blur-[85px] dark:bg-rose-500/10" />

        {/* Brand */}
        <div
          className={`relative z-10 flex h-[76px] shrink-0 items-center ${expanded ? "justify-between px-5" : "justify-center px-3"
            }`}
        >
          {!isMobile && !desktopExpanded ? (
            <button
              type="button"
              onClick={() => setDesktopExpanded(true)}
              aria-label="Expand sidebar"
              className={`group rounded-xl transition-all duration-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-[0_0_18px_rgba(59,130,246,0.12)] dark:hover:bg-blue-500/10 dark:hover:text-blue-400 dark:hover:shadow-[0_0_18px_rgba(59,130,246,0.15)] ${markClass}`}
            >
              <span className="flex group-hover:hidden">{brandMark}</span>
              <PanelLeftOpen size={19} className="hidden group-hover:block" />
            </button>
          ) : (
            <div className="flex min-w-0 items-center gap-3">
              <div className={`${markClass} rounded-xl shadow-[0_0_18px_rgba(99,102,241,0.12)]`}>
                {brandMark}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-bold tracking-[0.16em] text-slate-900 dark:text-white">
                  {title}
                </p>

                {subtitle && (
                  <p className="truncate text-[11px] text-slate-400 dark:text-slate-500">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
          )}

          {expanded && (
            <button
              type="button"
              onClick={() =>
                isMobile ? closeMobileSidebar() : setDesktopExpanded(false)
              }
              aria-label={isMobile ? "Close sidebar" : "Collapse sidebar"}
              className={`${iconButtonClass} transition-all duration-200 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10 dark:hover:text-blue-400`}
            >
              {isMobile ? <X size={18} /> : <PanelLeftClose size={18} />}
            </button>
          )}
        </div>

        <div className="relative z-10 mx-4 border-t border-slate-200 dark:border-white/[0.08]" />

        {/* Navigation */}
        <nav className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden px-3 py-4">
          {sections.map((section, index) => (
            <div key={section.title ?? index} className="mb-5">

              {section.title &&
                (expanded ? (
                  <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                    {section.title}
                  </p>
                ) : (
                  index > 0 && (
                    <div className="mx-2 mb-3 border-t border-slate-200 dark:border-white/[0.08]" />
                  )
                ))}

              <div className="space-y-1">
                {section.items.map((item) => {
                  const hasChildren = !!item.children?.length;
                  const isOpen = openGroups.includes(item.name);

                  const active =
                    activePath === item.href ||
                    !!item.children?.some((child) => activePath === child.href);

                  const itemClass = `group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-300 ${active
                      ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 font-medium text-white shadow-[0_4px_18px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_24px_rgba(139,92,246,0.3)]"
                      : "text-slate-500 hover:bg-gradient-to-r hover:from-blue-50 hover:via-violet-50 hover:to-rose-50 hover:text-blue-700 dark:text-slate-400 dark:hover:from-blue-500/[0.10] dark:hover:via-violet-500/[0.08] dark:hover:to-rose-500/[0.06] dark:hover:text-blue-300"
                    } ${expanded ? "" : "justify-center"}`;

                  const content = (
                    <>
                      <Icon icon={item.icon} />

                      {expanded && (
                        <>
                          <span className="flex-1 truncate text-left">
                            {item.name}
                          </span>

                          {item.badge != null && (
                            <span
                              className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${active
                                  ? "bg-white/20 text-white"
                                  : "border border-violet-200 bg-violet-50 text-violet-600 dark:border-violet-400/20 dark:bg-violet-500/10 dark:text-violet-300"
                                }`}
                            >
                              {item.badge}
                            </span>
                          )}

                          {hasChildren && (
                            <ChevronDown
                              size={15}
                              className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                }`}
                            />
                          )}
                        </>
                      )}
                    </>
                  );

                  return (
                    <div key={item.name}>
                      {hasChildren ? (
                        <button
                          type="button"
                          onClick={() => toggleGroup(item.name)}
                          aria-expanded={isOpen}
                          aria-label={item.name}
                          title={expanded ? undefined : item.name}
                          className={itemClass}
                        >
                          {content}
                        </button>
                      ) : (
                        <Link
                          to={item.href ?? "/"}
                          onClick={closeMobileSidebar}
                          aria-label={item.name}
                          title={expanded ? undefined : item.name}
                          className={itemClass}
                        >
                          {content}
                        </Link>
                      )}

                      {expanded && hasChildren && isOpen && (
                        <div className="ml-6 mt-1 space-y-1 border-l border-indigo-200 pl-4 dark:border-indigo-400/20">
                          {item.children!.map((child) => (
                            <Link
                              key={child.name}
                              to={child.href ?? "/"}
                              onClick={closeMobileSidebar}
                              className={`block rounded-lg px-3 py-2 text-xs transition-all duration-200 ${activePath === child.href
                                  ? "bg-gradient-to-r from-blue-50 to-violet-50 font-semibold text-indigo-700 dark:from-blue-500/10 dark:to-violet-500/10 dark:text-indigo-300"
                                  : "text-slate-400 hover:bg-rose-50/60 hover:text-rose-600 dark:hover:bg-rose-500/[0.06] dark:hover:text-rose-300"
                                }`}
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Profile */}
        {session?.authenticated && (
          <div className="relative z-10 shrink-0 border-t border-slate-200 p-3 dark:border-white/[0.08]">
            <div className="rounded-xl border border-blue-100/70 bg-gradient-to-r from-blue-50/70 via-violet-50/40 to-rose-50/60 p-2 transition-all duration-300 dark:border-white/[0.06] dark:from-blue-500/[0.06] dark:via-violet-500/[0.05] dark:to-rose-500/[0.05]">
              <LogoutButton user={{ role: session.user.role }} />
            </div>
          </div>
        )}
      </aside>

      {/* Mobile open button */}
      {isMobile && !mobileOpen && (
        <div className="sticky top-0 z-30 mb-5 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open sidebar"
            className="flex size-10 items-center justify-center rounded-xl border border-blue-200 bg-white text-blue-600 shadow-[0_4px_18px_rgba(59,130,246,0.12)] transition-all duration-300 hover:border-violet-300 hover:text-violet-600 hover:shadow-[0_4px_22px_rgba(139,92,246,0.18)] dark:border-white/10 dark:bg-[#111629] dark:text-blue-400 dark:hover:border-violet-400/40 dark:hover:text-violet-300"
          >
            <PanelLeftOpen size={19} />
          </button>
        </div>
      )}
    </>

  );
}