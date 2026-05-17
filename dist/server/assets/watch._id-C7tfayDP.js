import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { s as supabase } from "./client-BJ-vm1qO.js";
import { ArrowRight, Play, Loader2 } from "lucide-react";
import { R as Route } from "./router-Dtu-TNdS.js";
import "@supabase/supabase-js";
import "@tanstack/react-query";
import "sonner";
function WatchPage() {
  const {
    id
  } = Route.useParams();
  const [t, setT] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [currentUrl, setCurrentUrl] = useState(null);
  const [activeEpId, setActiveEpId] = useState(null);
  useEffect(() => {
    (async () => {
      const {
        data: title
      } = await supabase.from("titles").select("*").eq("id", id).maybeSingle();
      setT(title);
      if (title?.type === "movie") {
        setCurrentUrl(await resolveVideo(title.video_url));
      } else {
        const {
          data: eps
        } = await supabase.from("episodes").select("*").eq("title_id", id).order("season").order("episode_number");
        const list = eps ?? [];
        setEpisodes(list);
        if (list.length > 0) {
          setActiveEpId(list[0].id);
          setCurrentUrl(await resolveVideo(list[0].video_url));
        }
      }
    })();
  }, [id]);
  if (!t) return /* @__PURE__ */ jsx(Loading, {});
  return /* @__PURE__ */ jsx("main", { className: "min-h-screen", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-6 py-6", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4", children: [
      /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" }),
      "الرئيسية"
    ] }),
    /* @__PURE__ */ jsx("div", { className: "aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-card", children: currentUrl ? /* @__PURE__ */ jsx("video", { src: currentUrl, controls: true, autoPlay: true, className: "h-full w-full" }) : /* @__PURE__ */ jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground", children: "لا يوجد فيديو متاح" }) }),
    /* @__PURE__ */ jsx("div", { className: "mt-6 flex flex-col md:flex-row gap-6", children: /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-black mb-2", children: t.title }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-sm text-muted-foreground mb-4 flex-wrap", children: [
        t.year && /* @__PURE__ */ jsx("span", { children: t.year }),
        t.quality && /* @__PURE__ */ jsx("span", { className: "rounded bg-primary/20 text-primary px-2 py-0.5 font-bold", children: t.quality }),
        /* @__PURE__ */ jsx("span", { children: t.type === "movie" ? "فيلم" : "مسلسل" }),
        t.duration_minutes && /* @__PURE__ */ jsxs("span", { children: [
          t.duration_minutes,
          " دقيقة"
        ] }),
        t.genres?.length ? /* @__PURE__ */ jsx("span", { children: t.genres.join("، ") }) : null
      ] }),
      t.description && /* @__PURE__ */ jsx("p", { className: "text-foreground/80 leading-relaxed", children: t.description })
    ] }) }),
    t.type === "series" && episodes.length > 0 && /* @__PURE__ */ jsxs("section", { className: "mt-10", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-xl font-extrabold mb-4", children: "الحلقات" }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3", children: episodes.map((ep) => /* @__PURE__ */ jsxs("button", { onClick: async () => {
        setActiveEpId(ep.id);
        setCurrentUrl(await resolveVideo(ep.video_url));
      }, className: `group rounded-xl border p-3 text-right transition-colors ${activeEpId === ep.id ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/50"}`, children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsx(Play, { className: "h-3.5 w-3.5 text-primary" }),
          /* @__PURE__ */ jsxs("span", { className: "text-xs text-muted-foreground", children: [
            "م",
            ep.season,
            " • ح",
            ep.episode_number
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold line-clamp-1", children: ep.name ?? `الحلقة ${ep.episode_number}` })
      ] }, ep.id)) })
    ] })
  ] }) });
}
function Loading() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-[60vh] items-center justify-center", children: /* @__PURE__ */ jsx(Loader2, { className: "animate-spin" }) });
}
async function resolveVideo(url) {
  if (!url) return null;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  const {
    data
  } = supabase.storage.from("videos").getPublicUrl(url);
  return data?.publicUrl ?? null;
}
export {
  WatchPage as component
};
