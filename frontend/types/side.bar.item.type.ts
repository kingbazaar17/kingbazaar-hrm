import type { LucideIcon } from "lucide-react";
import {type LinkProps} from "@tanstack/react-router"
import type { ReactNode } from "react";
export type SidebarItem = {
  name: string;
  icon: LucideIcon,
  href?: LinkProps["to"];
  element? : ReactNode;
  children?: SidebarItem[];
}