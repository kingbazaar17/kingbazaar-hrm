import {CircleDollarSign} from "lucide-react"
import type {SidebarSection } from "../types/side.bar.item.type"
export const EmployeeSidebarList : SidebarSection[] = [
    {
        title : "Salary & Payroll",
        items : [
            {
                name : "Salary",
                icon : CircleDollarSign,
                href  : "/employee/salary"
            }
        ],

    }
]