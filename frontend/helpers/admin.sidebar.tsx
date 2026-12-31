import {BriefcaseBusiness, DollarSign, DoorOpen, HouseCog, LucideLayoutDashboard, MosqueIcon, UserGroup, UserPen} from "lucide-react"
import type { SidebarSection } from "../types/side.bar.item.type"
export const AdminSidebarList : SidebarSection[] = [
    {
       title : "Dashboard",
       items : [
       {
        name : "Dashboard",
        icon : LucideLayoutDashboard,
        href : "/admin"
       }
       ],
    },
    {
        title : "Masters",
        items : [
            {
                name : "Add Department",
                icon : HouseCog,
                badge : 0,
                href : "/admin/create-dept",
            }, 
            {
                name : "Add Designation",
                icon : BriefcaseBusiness
            },
            {
                name : "Employee Type",
                icon  : UserGroup,
            },
            {
                name : "Salary Type",
                icon : DollarSign,
            },
            {
                name : "Leave Master",
                icon : DoorOpen,
                badge : 2,
                children : [
                    {
                        name : "Approve Leave",
                        href : "/admin/approve-leave",

                    },
                    {
                        name : "Reject Leave"
                    }
                ]
            },
            {
                name : "Holiday Master",
                icon : MosqueIcon,
            },
            {
                name : "Grace Period Master",
                icon : UserPen,
            },

        ]
    }
]