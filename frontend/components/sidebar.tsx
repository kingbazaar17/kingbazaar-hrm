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
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh flex-col border-r border-neutral-200 bg-white ease-in-out dark:border-neutral-800 dark:bg-neutral-950 ${
          isMobile
            ? `w-[260px] transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`
            : `translate-x-0 transition-[width] duration-300 ${desktopExpanded ? "w-[260px]" : "w-[76px]"}`
        }`}
      >
        {/* Brand */}
        <div
          className={`flex h-[76px] shrink-0 items-center ${
            expanded ? "justify-between px-5" : "justify-center px-3"
          }`}
        >
          {!isMobile && !desktopExpanded ? (
            // Collapsed: hovering the logo reveals the expand icon
            <button
              type="button"
              onClick={() => setDesktopExpanded(true)}
              aria-label="Expand sidebar"
              className={`group ${markClass}`}
            >
              <span className="flex group-hover:hidden">{brandMark}</span>
              <PanelLeftOpen size={19} className="hidden group-hover:block" />
            </button>
          ) : (
            <div className="flex min-w-0 items-center gap-3">
              <div className={markClass}>{brandMark}</div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold tracking-[0.16em] text-neutral-900 dark:text-white">
                  {title}
                </p>
                {subtitle && (
                  <p className="truncate text-[11px] text-neutral-400">{subtitle}</p>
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
              className={iconButtonClass}
            >
              {isMobile ? <X size={18} /> : <PanelLeftClose size={18} />}
            </button>
          )}
        </div>

        <div className="mx-4 border-t border-neutral-200 dark:border-neutral-800" />

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4">
          {sections.map((section, index) => (
            <div key={section.title ?? index} className="mb-5">
              {section.title &&
                (expanded ? (
                  <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    {section.title}
                  </p>
                ) : (
                  index > 0 && (
                    <div className="mx-2 mb-3 border-t border-neutral-200 dark:border-neutral-800" />
                  )
                ))}

              <div className="space-y-1">
                {section.items.map((item) => {
                  const hasChildren = !!item.children?.length;
                  const isOpen = openGroups.includes(item.name);
                  const active =
                    activePath === item.href ||
                    !!item.children?.some((child) => activePath === child.href);

                  const itemClass = `flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all ${
                    active
                      ? "bg-neutral-950 font-medium text-white dark:bg-white dark:text-neutral-950"
                      : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                  } ${expanded ? "" : "justify-center"}`;

                  const content = (
                    <>
                      <Icon icon={item.icon} />
                      {expanded && (
                        <>
                          <span className="flex-1 truncate text-left">{item.name}</span>
                          {item.badge != null && (
                            <span>
                              {item.badge}
                            </span>
                          )}
                          {hasChildren && (
                            <ChevronDown
                              size={15}
                              className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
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
                        <div className="ml-6 mt-1 space-y-1 border-l border-neutral-200 pl-4 dark:border-neutral-800">
                          {item.children!.map((child) => (
                            <Link
                              key={child.name}
                              to={child.href ?? "/"}
                              onClick={closeMobileSidebar}
                              className={`block rounded-lg px-3 py-2 text-xs transition ${
                                activePath === child.href
                                  ? "font-semibold text-neutral-950 dark:text-white"
                                  : "text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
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
          <div className="shrink-0 border-t border-neutral-200 p-3 dark:border-neutral-800">
            <div className="p-2">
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
            className="flex size-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-lg dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
          >
            <PanelLeftOpen size={19} />
          </button>
        </div>
      )}
    </>
  );
}