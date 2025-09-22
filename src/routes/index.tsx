import App from "@/App";
import About from "@/pages/About";
import LoginPage from "@/pages/Login";
import SignUpPage from "@/pages/SignUp";
import Verify from "@/pages/Verify";

import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    Component: App,
    path: "/",
    children: [
      {
        Component: About,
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
  }
    ],
  },
 
]);