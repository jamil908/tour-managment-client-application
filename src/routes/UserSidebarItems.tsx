
import { Bookings } from "@/pages/user/Bookings";
import type { ISidebarItem } from "@/types";

export const UserSidebarItems : ISidebarItem[]=[
    {
      title: "Bookings",
      
      items: [
        {
          title: "bookings",
          url: "/user/bookings",
          component:Bookings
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