import type { LinkProps } from "@tanstack/react-router";
import type { ComponentType, ReactElement, ReactNode } from "react";

/** A lucide/react-icons/SVGR component, an inline <svg>, or a URL to an .svg file */
export type SidebarIcon =
  | ComponentType<{ className?: string }>
  | ReactElement
  | string;

export type SidebarChild = {
  name: string;
  href?: LinkProps["to"];
};

export type SidebarItem = {
  name: string;
  icon: SidebarIcon;
  href?: LinkProps["to"];
  badge?: ReactNode;
  children?: SidebarChild[];
};

export type SidebarSection = {
  title?: string; // e.g. "MAIN", "RECRUITMENT"
  items: SidebarItem[];
};