import type { ISidebarItem } from "@/types"

export const generateRoute = (sidebarItems: ISidebarItem[]) => {
  return sidebarItems.flatMap((section) =>
    section.items
      .filter((route) => route.url.startsWith("/user") || route.url.startsWith("/admin") || route.url.startsWith("/super-admin")) // ✅ শুধু nested route গুলো নেবে
      .map((route) => ({
        path: route.url.replace(/^\/(user|admin|super-admin)\//, ""), // ✅ child route relative path এ রূপান্তর
        Component: route.component,
      }))
  );
};