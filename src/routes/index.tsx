import App from "@/App";
import DashboardLayout from "@/components/layout/DashboardLayout";
import About from "@/pages/About";
import LoginPage from "@/pages/Login";
import SignUpPage from "@/pages/SignUp";
import { Bookings } from "@/pages/user/Bookings";
import Verify from "@/pages/Verify";
import { generateRoute } from "@/utils/generateRoute";

import { createBrowserRouter, Navigate } from "react-router";
import { AdminSidebarItems } from "./AdminSidebarItems";
import { UserSidebarItems } from "./UserSidebarItems";
import { withAuth } from "@/utils/withAuth";
import Unauthorized from "@/pages/Unauthorized";
import type { TRole } from "@/types";
import Role from "@/constants/role";

export const router = createBrowserRouter([
  {
    Component: App,
    path: "/",
    children: [
      {
        Component: withAuth(About),
        path: "about",
      },
       {
    Component:LoginPage,
    path:"/login"
  },
    {
    Component:SignUpPage,
    path:"/signUp"
  },
    {
    Component:Verify,
    path:"/verify"
  },
    {
    Component:Unauthorized,
    path:"/unauthorized"
  }
    ],
  },
  {
    Component:withAuth(DashboardLayout,Role.superAdmin as TRole),
    path:"/admin",
    children:[
      {index : true , element : <Navigate to="/admin/analytics"></Navigate>},
      ...generateRoute(AdminSidebarItems)    ],
  },
 
  {
    Component:DashboardLayout,
    path:"/user",
    children:[
            {index : true , element : <Navigate to="/user/bookings"></Navigate>},
      ...generateRoute(UserSidebarItems)
     
    ],
  },
 
]);