import Role from "@/constants/role";
import { AdminSidebarItems } from "@/routes/AdminSidebarItems";
import { UserSidebarItems } from "@/routes/UserSidebarItems";
import type { TRole } from "@/types";


export const getsSidebarItems =(userRole :TRole)=>{
        switch (userRole ) {
            case Role.admin:
             return [...AdminSidebarItems]
            case Role.superAdmin:
             return [...AdminSidebarItems]
            case Role.user:
             return [...UserSidebarItems]
        
            default:
             return  []
        }
}