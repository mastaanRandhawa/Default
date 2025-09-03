import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { ROUTES } from "../constants";

export default [
  index("../pages/Home.tsx"),
  route("about", "../pages/About.tsx"),
  route("services", "../pages/Services.tsx"),
  route("contact", "../pages/Contact.tsx"),
  route("blog", "../pages/Blog.tsx"),
  route("faq", "../pages/FAQ.tsx"),
  route("privacy", "../pages/Privacy.tsx"),
  route("terms", "../pages/Terms.tsx"),
  route("login", "../pages/Login.tsx"),
  route("register", "../pages/Register.tsx"),
] satisfies RouteConfig;
