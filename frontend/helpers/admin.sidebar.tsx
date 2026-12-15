import {UserGroupIcon} from "lucide-react"
import type { SidebarItem } from "../types/side.bar.item.type"
export const AdminSidebarList : SidebarItem[] = [
    {
        name : "Employee Records",
        icon : UserGroupIcon,
        href : "/admin/employee",

    },
    {
        name : "Monthly Salaries & Deductions",
        icon : UserGroupIcon,
        href : "/admin/emp-monthly",

    },
]