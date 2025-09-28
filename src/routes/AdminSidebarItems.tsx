import AddDivision from "@/pages/admin/AddDivision";
import AddTour from "@/pages/admin/AddTour";
import AddTourType from "@/pages/admin/AddTourType";

import type { ISidebarItem } from "@/types";
import { lazy } from "react";


const Analytics = lazy(()=>import( "@/pages/admin/Analytics"))

export const AdminSidebarItems : ISidebarItem[]=[
    {
      title: "Dashboard",
      
      items: [
        {
          title: "Analytic",
          url: "/admin/analytics",
          component:Analytics
        },
       
            {
          title: "Add Division",
          url: "/admin/add-divisions",
          component: AddDivision
        },
       {
          title: " Add Tour Type",
          url: "/admin/add-tour-type",
          component: AddTourType
        },
        {
          title: " Add Tour ",
          url: "/admin/add-tour",
          component: AddTour
        },
   
      ],
    },
    {
    title: "Main",
    items: [
      {
        title: "Home",
        url: "/",  
      },
    ],
  },


   


  ]