import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { s as supabase } from "./client-BJ-vm1qO.js";
import { u as useAuth } from "./router-Dtu-TNdS.js";
import { Link } from "@tanstack/react-router";
import { Play, Loader2, Plus } from "lucide-react";
import "@supabase/supabase-js";
import "@tanstack/react-query";
import "sonner";
function TitleCard({ t }) {
  return /* @__PURE__ */ jsxs(
    Link,
    {
      to: "/watch/$id",
      params: { id: t.id },
      className: "group relative block overflow-hidden rounded-xl bg-card shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-glow",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "aspect-[2/3] overflow-hidden bg-muted", children: [
          t.poster_url ? /* @__PURE__ */ jsx(
            "img",
            {
              src: t.poster_url,
              alt: t.title,
              loading: "lazy",
              className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            }
          ) : /* @__PURE__ */ jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground text-sm", children: "بدون صورة" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-90" }),
          /* @__PURE__ */ jsxs("div", { className: "absolute top-2 left-2 flex gap-1.5", children: [
            t.quality && /* @__PURE__ */ jsx("span", { className: "rounded-md bg-primary/90 px-2 py-0.5 text-[11px] font-bold text-primary-foreground", children: t.quality }),
            t.year && /* @__PURE__ */ jsx("span", { className: "rounded-md bg-accent/90 px-2 py-0.5 text-[11px] font-bold text-accent-foreground", children: t.year })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100", children: /* @__PURE__ */ jsx("div", { className: "rounded-full bg-primary/90 p-4 shadow-glow", children: /* @__PURE__ */ jsx(Play, { className: "h-6 w-6 text-primary-foreground fill-current" }) }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "absolute bottom-0 right-0 left-0 p-3", children: [
          /* @__PURE__ */ jsx("h3", { className: "line-clamp-1 text-sm font-bold text-foreground", children: t.title }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: t.type === "movie" ? "فيلم" : "مسلسل" })
        ] })
      ]
    }
  );
}
function HomePage() {
  const [titles, setTitles] = useState(null);
  useEffect(() => {
    supabase.from("titles").select("*").order("created_at", {
      ascending: false
    }).then(({
      data
    }) => setTitles(data ?? []));
  }, []);
  const featured = titles?.find((t) => t.is_featured) ?? titles?.[0];
  const movies = titles?.filter((t) => t.type === "movie") ?? [];
  const series = titles?.filter((t) => t.type === "series") ?? [];
  return /* @__PURE__ */ jsxs("main", { className: "min-h-screen", children: [
    featured ? /* @__PURE__ */ jsxs("section", { className: "relative h-[70vh] min-h-[500px] w-full overflow-hidden", children: [
      featured.backdrop_url || featured.poster_url ? /* @__PURE__ */ jsx("img", { src: featured.backdrop_url ?? featured.poster_url, alt: featured.title, className: "absolute inset-0 h-full w-full object-cover" }) : /* @__PURE__ */ jsx("div", { className: "absolute inset-0 gradient-primary opacity-30" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 gradient-hero" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-l from-background via-background/40 to-transparent" }),
      /* @__PURE__ */ jsx("div", { className: "relative z-10 mx-auto max-w-7xl px-6 h-full flex items-end pb-16", children: /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
        featured.quality && /* @__PURE__ */ jsx("span", { className: "inline-block rounded-md bg-primary/90 px-2.5 py-1 text-xs font-bold text-primary-foreground mb-3", children: featured.quality }),
        /* @__PURE__ */ jsx("h1", { className: "text-5xl md:text-6xl font-black mb-3 leading-tight", children: featured.title }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-sm text-muted-foreground mb-4", children: [
          featured.year && /* @__PURE__ */ jsx("span", { children: featured.year }),
          /* @__PURE__ */ jsx("span", { children: "•" }),
          /* @__PURE__ */ jsx("span", { children: featured.type === "movie" ? "فيلم" : "مسلسل" }),
          featured.genres?.length ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("span", { children: "•" }),
            /* @__PURE__ */ jsx("span", { children: featured.genres.slice(0, 3).join("، ") })
          ] }) : null
        ] }),
        featured.description && /* @__PURE__ */ jsx("p", { className: "text-base text-foreground/80 mb-6 line-clamp-3", children: featured.description }),
        /* @__PURE__ */ jsx("div", { className: "flex gap-3", children: /* @__PURE__ */ jsxs(Link, { to: "/watch/$id", params: {
          id: featured.id
        }, className: "flex items-center gap-2 rounded-full gradient-primary px-6 py-2.5 font-bold text-primary-foreground shadow-glow", children: [
          /* @__PURE__ */ jsx(Play, { className: "h-4 w-4 fill-current" }),
          "شاهد الآن"
        ] }) })
      ] }) })
    ] }) : null,
    /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl px-6 py-12 space-y-12", children: titles === null ? /* @__PURE__ */ jsx("div", { className: "flex justify-center py-20", children: /* @__PURE__ */ jsx(Loader2, { className: "animate-spin" }) }) : titles.length === 0 ? /* @__PURE__ */ jsx(EmptyState, {}) : /* @__PURE__ */ jsxs(Fragment, { children: [
      movies.length > 0 && /* @__PURE__ */ jsx(Row, { label: "الأفلام", items: movies }),
      series.length > 0 && /* @__PURE__ */ jsx(Row, { label: "المسلسلات", items: series })
    ] }) })
  ] });
}
function Row({
  label,
  items
}) {
  return /* @__PURE__ */ jsxs("section", { children: [
    /* @__PURE__ */ jsxs("h2", { className: "text-2xl font-extrabold mb-5 flex items-center gap-3", children: [
      /* @__PURE__ */ jsx("span", { className: "h-7 w-1.5 rounded-full gradient-primary" }),
      label
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4", children: items.map((t) => /* @__PURE__ */ jsx(TitleCard, { t }, t.id)) })
  ] });
}
function EmptyState() {
  const {
    isAdmin
  } = useAuth();
  return /* @__PURE__ */ jsxs("div", { className: "text-center py-20", children: [
    /* @__PURE__ */ jsx("h2", { className: "text-2xl font-bold mb-2", children: "لا يوجد محتوى بعد" }),
    /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mb-6", children: isAdmin ? "ابدأ بإضافة أول فيلم أو مسلسل من لوحة التحكم" : "انتظر حتى يضيف الأدمن المحتوى" }),
    isAdmin && /* @__PURE__ */ jsxs(Link, { to: "/admin", className: "inline-flex items-center gap-2 rounded-full gradient-primary px-6 py-2.5 font-bold text-primary-foreground shadow-glow", children: [
      /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
      "أضف محتوى"
    ] })
  ] });
}
export {
  HomePage as component
};
