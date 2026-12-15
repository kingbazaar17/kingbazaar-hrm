
import { useEffect, useState } from "react";
import {
  PanelLeftClose,
  PanelLeftOpen,
  ChevronDown,
  UserRound,
  X,
} from "lucide-react";

import type { SidebarItem } from "../types/side.bar.item.type";
import { Link } from "@tanstack/react-router";
import { getSession } from "../helpers/get.session";
import { LogoutButton } from "./logout.button";

type SidebarProps = {
  items: SidebarItem[];
  activePath?: string;
};
export function Sidebar({ items, activePath = "/" }: SidebarProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [desktopExpanded, setDesktopExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<string[]>([]);
  type Session = Awaited<ReturnType<typeof getSession>>;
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

  const expanded = isMobile ? mobileOpen : desktopExpanded;

  const closeMobileSidebar = () => {
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const toggleGroup = (name: string) => {
    if (!isMobile && !desktopExpanded) {
      setDesktopExpanded(true);
      setOpenGroups((prev) =>
        prev.includes(name) ? prev : [...prev, name]
      );
      return;
    }

    setOpenGroups((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isMobile && mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Sidebar */}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh flex-col
    border-r border-neutral-200 bg-white
    ease-in-out
    dark:border-neutral-800 dark:bg-neutral-950
    ${isMobile
            ? `w-[260px] transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"
            }`
            : `translate-x-0 transition-[width] duration-300 ${desktopExpanded ? "w-[260px]" : "w-[76px]"
            }`
          }`}
      >
        {/* Brand */}
        <div
          className={`flex h-[76px] shrink-0 items-center ${expanded ? "justify-between px-5" : "justify-center px-3"
            }`}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-black">
              <span className="font-bold">K</span>
            </div>

            {expanded && (
              <span className="whitespace-nowrap text-sm font-bold tracking-[0.16em] text-neutral-900 dark:text-white">
                KINGBAZAR
              </span>
            )}
          </div>

          {/* Desktop collapse */}
          {!isMobile && desktopExpanded && (
            <button
              type="button"
              onClick={() => setDesktopExpanded(false)}
              aria-label="Collapse sidebar"
              className="rounded-lg p-2 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-white"
            >
              <PanelLeftClose size={18} />
            </button>
          )}

          {/* Mobile close */}
          {isMobile && mobileOpen && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
              className="rounded-lg p-2  hover-highlight text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-white"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="mx-4 border-t border-neutral-200 dark:border-neutral-800" />

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-6">
          {expanded && (
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.18em] text-neutral-400">
              WORKSPACE
            </p>
          )}

          <div className="space-y-1">
            {items.map((item) => {
              const Icon = item.icon;
              const hasChildren = !!item.children?.length;
              const isOpen = openGroups.includes(item.name);

              const active =
                activePath === item.href ||
                !!item.children?.some(
                  (child) => activePath === child.href
                );

              const itemClass = `group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all
                ${active
                  ? "bg-neutral-950 font-medium text-white dark:bg-white dark:text-neutral-950"
                  : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"
                }
                ${!expanded ? "justify-center" : ""}`;

              return (
                <div key={item.name}>
                  {hasChildren ? (
                    <button
                      type="button"
                      onClick={() => toggleGroup(item.name)}
                      title={!expanded ? item.name : undefined}
                      className={itemClass}
                    >
                      <Icon size={19} className="shrink-0" />

                      {expanded && (
                        <>
                          <span className="flex-1 whitespace-nowrap text-left">
                            {item.name}
                          </span>

                          <ChevronDown
                            size={15}
                            className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""
                              }`}
                          />
                        </>
                      )}
                    </button>
                  ) : (
                    <Link
                      to={item.href ?? "/"}
                      onClick={closeMobileSidebar}
                      title={!expanded ? item.name : undefined}
                      className={itemClass}
                    >
                      <Icon size={19} className="shrink-0" />

                      {expanded && (
                        <span className="flex-1 whitespace-nowrap text-left">
                          {item.name}
                        </span>
                      )}
                    </Link>
                  )}

                  {/* Children */}
                  {expanded && hasChildren && isOpen && (
                    <div className="ml-6 mt-1 space-y-1 border-l border-neutral-200 pl-4 dark:border-neutral-800">
                      {item.children!.map((child) => (
                        <Link
                          key={child.name}
                          to={child.href ?? "/"}
                          onClick={closeMobileSidebar}
                          className={`block rounded-lg px-3 py-2 text-xs transition ${activePath === child.href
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
        </nav>

        {/* Profile */}
        <div className="shrink-0 border-t border-neutral-200 p-3 dark:border-neutral-800">
          <div
            className={`flex items-center gap-3 rounded-xl p-2 transition hover:bg-neutral-100 dark:hover:bg-neutral-900 ${!expanded ? "justify-center" : ""
              }`}
          >
            {expanded && (
              <>
                <button
                  type="button"
                  aria-label="Log out"
                  className="w-full"
                >
                  {
                    session?.authenticated && <LogoutButton user={{ role: session.user.role }} />
                  }
                </button>
              </>
            )}
          </div>
        </div>
      </aside>

      {/* Desktop collapsed expand button */}
      {!isMobile && !desktopExpanded && (
        <button
          type="button"
          onClick={() => setDesktopExpanded(true)}
          aria-label="Expand sidebar"
          className="fixed left-[18px] top-[18px] z-[60] flex size-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-sm transition hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
        >
          <PanelLeftOpen size={19} />
        </button>
      )}

      {/* Mobile floating open button */}
      {isMobile && !mobileOpen && (
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open sidebar"
          className="fixed left-4 top-4 z-[60] flex size-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-sm transition hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
        >
          <PanelLeftOpen size={19} />
        </button>
      )}
    </>
  );
}
