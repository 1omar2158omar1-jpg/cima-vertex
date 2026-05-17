import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { useNavigate, Link, createRootRouteWithContext, useRouter, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { Toaster } from "sonner";
import { useState, useRef, useEffect, createContext, useContext } from "react";
import { s as supabase } from "./client-BJ-vm1qO.js";
import { Shield, LogOut, Film } from "lucide-react";
const appCss = "/assets/styles-ChlYlJZN.css";
const USERNAME_DOMAIN = "cinanow.local";
const Ctx = createContext(void 0);
const AUTO_REFRESH_STOP_DELAYS = [0, 250, 1e3, 3e3, 8e3];
function stopAuthAutoRefresh() {
  if (typeof window === "undefined") return;
  try {
    supabase.auth.stopAutoRefresh();
  } catch (error) {
    console.warn("[auth] stop auto refresh failed", error);
  }
}
stopAuthAutoRefresh();
async function getAdminRole(userId) {
  const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle();
  if (error) {
    console.warn("[auth] admin role check failed", error.message);
    return false;
  }
  return !!data;
}
function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const lastUserIdRef = useRef(null);
  useEffect(() => {
    let cancelled = false;
    const stopTimers = AUTO_REFRESH_STOP_DELAYS.map(
      (delay) => window.setTimeout(stopAuthAutoRefresh, delay)
    );
    window.addEventListener("focus", stopAuthAutoRefresh);
    document.addEventListener("visibilitychange", stopAuthAutoRefresh);
    const handle = (s, source) => {
      if (source === "SIGNED_IN") stopAuthAutoRefresh();
      setSession(s);
      setUser(s?.user ?? null);
      const uid = s?.user?.id ?? null;
      if (uid === lastUserIdRef.current) {
        setLoading(false);
        return;
      }
      lastUserIdRef.current = uid;
      if (!uid) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }
      setTimeout(async () => {
        const admin = await getAdminRole(uid);
        if (cancelled) return;
        setIsAdmin(admin);
        setLoading(false);
      }, 0);
    };
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      if (event !== "TOKEN_REFRESHED") {
        console.log("[auth]", event, s?.user?.email ?? "no-user");
      }
      if (event === "TOKEN_REFRESHED") {
        setSession(s);
        setUser(s?.user ?? null);
        stopAuthAutoRefresh();
        return;
      }
      handle(s, event);
    });
    return () => {
      cancelled = true;
      stopTimers.forEach(window.clearTimeout);
      window.removeEventListener("focus", stopAuthAutoRefresh);
      document.removeEventListener("visibilitychange", stopAuthAutoRefresh);
      sub.subscription.unsubscribe();
    };
  }, []);
  const signIn = async (username, password) => {
    const email = username.includes("@") ? username : `${username.toLowerCase()}@${USERNAME_DOMAIN}`;
    setLoading(true);
    stopAuthAutoRefresh();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    stopAuthAutoRefresh();
    if (error) setLoading(false);
    return { error: error?.message ?? null };
  };
  const signOut = async () => {
    await supabase.auth.signOut();
  };
  return /* @__PURE__ */ jsx(Ctx.Provider, { value: { user, session, isAdmin, loading, signIn, signOut }, children });
}
function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside AuthProvider");
  return c;
}
function Header() {
  const { user, isAdmin, signOut } = useAuth();
  const nav = useNavigate();
  return /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6 h-16 flex items-center justify-between", children: [
    /* @__PURE__ */ jsx(Link, { to: "/", className: "flex items-center gap-2 group", children: /* @__PURE__ */ jsxs("span", { className: "text-2xl font-extrabold tracking-tight", children: [
      /* @__PURE__ */ jsx("span", { className: "text-foreground", children: "Cima" }),
      /* @__PURE__ */ jsx("span", { className: "bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent", children: "Ve" })
    ] }) }),
    /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(Link, { to: "/", className: "px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors", children: "الرئيسية" }),
      isAdmin ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsxs(
          Link,
          {
            to: "/admin",
            className: "flex items-center gap-1.5 px-3 py-2 text-sm text-accent hover:text-accent/80 transition-colors",
            children: [
              /* @__PURE__ */ jsx(Shield, { className: "w-4 h-4" }),
              "لوحة التحكم"
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: async () => {
              await signOut();
              nav({ to: "/" });
            },
            className: "flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors",
            children: [
              /* @__PURE__ */ jsx(LogOut, { className: "w-4 h-4" }),
              "خروج"
            ]
          }
        )
      ] }) : !user ? /* @__PURE__ */ jsxs(
        Link,
        {
          to: "/login",
          className: "flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors",
          title: "دخول الأدمن",
          children: [
            /* @__PURE__ */ jsx(Film, { className: "w-4 h-4" }),
            "أدمن"
          ]
        }
      ) : null
    ] })
  ] }) });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center px-4", children: /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold", children: "404" }),
    /* @__PURE__ */ jsx("p", { className: "mt-4 text-muted-foreground", children: "الصفحة غير موجودة" }),
    /* @__PURE__ */ jsx("a", { href: "/", className: "mt-6 inline-block rounded-full gradient-primary px-6 py-2 font-semibold text-primary-foreground", children: "الرئيسية" })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center px-4", children: /* @__PURE__ */ jsxs("div", { className: "text-center max-w-md", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold", children: "حدث خطأ" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: error.message }),
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: () => {
          router2.invalidate();
          reset();
        },
        className: "mt-6 rounded-full gradient-primary px-6 py-2 font-semibold text-primary-foreground",
        children: "حاول مرة أخرى"
      }
    )
  ] }) });
}
const Route$4 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CimaVe — منصة الأفلام والمسلسلات" },
      { name: "description", content: "منصة خاصة لمشاهدة الأفلام والمسلسلات" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "ar", dir: "rtl", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$4.useRouteContext();
  return /* @__PURE__ */ jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxs(AuthProvider, { children: [
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsx(Outlet, {}),
    /* @__PURE__ */ jsx(Toaster, { position: "top-center", theme: "dark", richColors: true })
  ] }) });
}
const $$splitComponentImporter$3 = () => import("./login-CpZiAVFe.js");
const Route$3 = createFileRoute("/login")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
  head: () => ({
    meta: [{
      title: "تسجيل الدخول — CimaVe"
    }]
  })
});
const $$splitComponentImporter$2 = () => import("./admin-BvxyniEp.js");
const Route$2 = createFileRoute("/admin")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  head: () => ({
    meta: [{
      title: "لوحة التحكم — CimaVe"
    }]
  })
});
const $$splitComponentImporter$1 = () => import("./index-CflmUZcp.js");
const Route$1 = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./watch._id-C7tfayDP.js");
const Route = createFileRoute("/watch/$id")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const LoginRoute = Route$3.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$4
});
const AdminRoute = Route$2.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$4
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$4
});
const WatchIdRoute = Route.update({
  id: "/watch/$id",
  path: "/watch/$id",
  getParentRoute: () => Route$4
});
const rootRouteChildren = {
  IndexRoute,
  AdminRoute,
  LoginRoute,
  WatchIdRoute
};
const routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route as R,
  router as r,
  useAuth as u
};
