import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { s as supabase } from "./client-BJ-vm1qO.js";
import { u as useAuth } from "./router-Dtu-TNdS.js";
import { toast } from "sonner";
import { Loader2, Plus, Film, Tv, Trash2, Upload } from "lucide-react";
import "@supabase/supabase-js";
import "@tanstack/react-query";
function AdminPage() {
  const {
    user,
    isAdmin,
    loading
  } = useAuth();
  const [titles, setTitles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editEpisodesFor, setEditEpisodesFor] = useState(null);
  const refresh = async () => {
    const {
      data
    } = await supabase.from("titles").select("id,type,title,year,poster_url,quality").order("created_at", {
      ascending: false
    });
    setTitles(data ?? []);
  };
  useEffect(() => {
    if (isAdmin) refresh();
  }, [isAdmin]);
  if (loading) return /* @__PURE__ */ jsx("div", { className: "flex justify-center py-20", children: /* @__PURE__ */ jsx(Loader2, { className: "animate-spin" }) });
  if (!user) return /* @__PURE__ */ jsxs("div", { className: "text-center py-20 px-4", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold", children: "يجب تسجيل الدخول" }),
    /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-2", children: "انتهت جلستك أو لم تسجّل دخولك بعد" }),
    /* @__PURE__ */ jsx(Link, { to: "/login", className: "inline-block mt-6 rounded-full gradient-primary px-6 py-2 font-bold text-primary-foreground", children: "تسجيل الدخول" })
  ] });
  if (!isAdmin) return /* @__PURE__ */ jsxs("div", { className: "text-center py-20", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold", children: "غير مصرح" }),
    /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-2", children: "هذه الصفحة للأدمن فقط" })
  ] });
  return /* @__PURE__ */ jsxs("main", { className: "mx-auto max-w-6xl px-6 py-10", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-3xl font-black", children: "لوحة التحكم" }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "إدارة الأفلام والمسلسلات" })
      ] }),
      /* @__PURE__ */ jsxs("button", { onClick: () => setShowForm(true), className: "flex items-center gap-2 rounded-full gradient-primary px-5 py-2.5 font-bold text-primary-foreground shadow-glow", children: [
        /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
        "إضافة جديد"
      ] })
    ] }),
    showForm && /* @__PURE__ */ jsx(AddForm, { onClose: () => setShowForm(false), onSaved: refresh }),
    editEpisodesFor && /* @__PURE__ */ jsx(EpisodesPanel, { title: editEpisodesFor, onClose: () => setEditEpisodesFor(null) }),
    /* @__PURE__ */ jsx("div", { className: "rounded-2xl bg-card border border-border overflow-hidden", children: titles.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-center py-12 text-muted-foreground", children: "لا يوجد محتوى — أضف أول واحد" }) : /* @__PURE__ */ jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsx("thead", { className: "bg-muted/50", children: /* @__PURE__ */ jsxs("tr", { className: "text-right", children: [
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-semibold", children: "الصورة" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-semibold", children: "العنوان" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-semibold", children: "النوع" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-semibold", children: "السنة" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-semibold", children: "الجودة" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-semibold w-24" })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: titles.map((t) => /* @__PURE__ */ jsxs("tr", { className: "border-t border-border hover:bg-muted/30", children: [
        /* @__PURE__ */ jsx("td", { className: "px-4 py-2", children: t.poster_url ? /* @__PURE__ */ jsx("img", { src: t.poster_url, alt: "", className: "h-14 w-10 rounded object-cover" }) : /* @__PURE__ */ jsx("div", { className: "h-14 w-10 rounded bg-muted" }) }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-2 font-semibold", children: t.title }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-2", children: /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1 text-xs", children: [
          t.type === "movie" ? /* @__PURE__ */ jsx(Film, { className: "h-3 w-3" }) : /* @__PURE__ */ jsx(Tv, { className: "h-3 w-3" }),
          t.type === "movie" ? "فيلم" : "مسلسل"
        ] }) }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-2", children: t.year ?? "—" }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-2", children: t.quality ?? "—" }),
        /* @__PURE__ */ jsx("td", { className: "px-4 py-2", children: /* @__PURE__ */ jsxs("div", { className: "flex gap-1.5 justify-end", children: [
          t.type === "series" && /* @__PURE__ */ jsx("button", { onClick: () => setEditEpisodesFor(t), className: "rounded-md bg-secondary px-2 py-1 text-xs hover:bg-secondary/70", children: "الحلقات" }),
          /* @__PURE__ */ jsx("button", { onClick: async () => {
            if (!confirm(`حذف "${t.title}"؟`)) return;
            const {
              error
            } = await supabase.from("titles").delete().eq("id", t.id);
            if (error) toast.error(error.message);
            else {
              toast.success("تم الحذف");
              refresh();
            }
          }, className: "rounded-md bg-destructive/10 text-destructive p-1.5 hover:bg-destructive/20", children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" }) })
        ] }) })
      ] }, t.id)) })
    ] }) })
  ] });
}
function AddForm({
  onClose,
  onSaved
}) {
  const [type, setType] = useState("movie");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [year, setYear] = useState((/* @__PURE__ */ new Date()).getFullYear().toString());
  const [quality, setQuality] = useState("1080p");
  const [genres, setGenres] = useState("");
  const [duration, setDuration] = useState("");
  const [posterFile, setPosterFile] = useState(null);
  const [posterUrl, setPosterUrl] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      let finalPoster = posterUrl.trim() || null;
      if (posterFile) {
        const path = `${crypto.randomUUID()}-${posterFile.name}`;
        const {
          error: error2
        } = await supabase.storage.from("posters").upload(path, posterFile, {
          upsert: false
        });
        if (error2) throw error2;
        const {
          data
        } = supabase.storage.from("posters").getPublicUrl(path);
        finalPoster = data.publicUrl;
      }
      let finalVideo = null;
      if (type === "movie") {
        if (videoFile) {
          const path = `${crypto.randomUUID()}-${videoFile.name}`;
          const {
            error: error2
          } = await supabase.storage.from("videos").upload(path, videoFile, {
            upsert: false
          });
          if (error2) throw error2;
          finalVideo = path;
        } else if (videoUrl.trim()) {
          finalVideo = videoUrl.trim();
        }
      }
      const {
        error
      } = await supabase.from("titles").insert({
        type,
        title: title.trim(),
        description: description.trim() || null,
        year: year ? Number(year) : null,
        quality: quality || null,
        genres: genres ? genres.split(",").map((g) => g.trim()).filter(Boolean) : [],
        duration_minutes: duration ? Number(duration) : null,
        poster_url: finalPoster,
        video_url: finalVideo
      });
      if (error) throw error;
      toast.success("تمت الإضافة");
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "خطأ في الحفظ");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ jsx("div", { className: "fixed inset-0 z-50 bg-background/80 backdrop-blur flex items-center justify-center p-4 overflow-y-auto", children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "bg-card rounded-2xl border border-border w-full max-w-2xl p-6 my-8 max-h-[90vh] overflow-y-auto shadow-card", children: [
    /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold mb-5", children: "إضافة محتوى جديد" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsx("div", { className: "flex gap-2", children: ["movie", "series"].map((opt) => /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setType(opt), className: `flex-1 rounded-lg px-3 py-2 text-sm font-bold border transition-colors ${type === opt ? "bg-primary text-primary-foreground border-primary" : "bg-secondary border-border"}`, children: opt === "movie" ? "فيلم" : "مسلسل" }, opt)) }),
      /* @__PURE__ */ jsx(Field, { label: "العنوان", required: true, children: /* @__PURE__ */ jsx("input", { value: title, onChange: (e) => setTitle(e.target.value), required: true, className: inputCls }) }),
      /* @__PURE__ */ jsx(Field, { label: "الوصف", children: /* @__PURE__ */ jsx("textarea", { value: description, onChange: (e) => setDescription(e.target.value), rows: 3, className: inputCls }) }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsx(Field, { label: "السنة", children: /* @__PURE__ */ jsx("input", { type: "number", value: year, onChange: (e) => setYear(e.target.value), className: inputCls }) }),
        /* @__PURE__ */ jsx(Field, { label: "الجودة", children: /* @__PURE__ */ jsx("input", { value: quality, onChange: (e) => setQuality(e.target.value), placeholder: "1080p", className: inputCls }) }),
        /* @__PURE__ */ jsx(Field, { label: "المدة (د)", children: /* @__PURE__ */ jsx("input", { type: "number", value: duration, onChange: (e) => setDuration(e.target.value), className: inputCls }) })
      ] }),
      /* @__PURE__ */ jsx(Field, { label: "التصنيفات (افصل بفاصلة)", children: /* @__PURE__ */ jsx("input", { value: genres, onChange: (e) => setGenres(e.target.value), placeholder: "دراما، كوميدي", className: inputCls }) }),
      /* @__PURE__ */ jsx(Field, { label: "البوستر", children: /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx("input", { type: "file", accept: "image/*", onChange: (e) => setPosterFile(e.target.files?.[0] ?? null), className: "text-sm" }),
        /* @__PURE__ */ jsx("input", { value: posterUrl, onChange: (e) => setPosterUrl(e.target.value), placeholder: "أو ألصق رابط صورة", className: inputCls })
      ] }) }),
      type === "movie" && /* @__PURE__ */ jsx(Field, { label: "الفيديو", children: /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx("input", { type: "file", accept: "video/*", onChange: (e) => setVideoFile(e.target.files?.[0] ?? null), className: "text-sm" }),
        /* @__PURE__ */ jsx("input", { value: videoUrl, onChange: (e) => setVideoUrl(e.target.value), placeholder: "أو ألصق رابط mp4 مباشر", className: inputCls })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex gap-2 mt-6", children: [
      /* @__PURE__ */ jsx("button", { type: "button", onClick: onClose, className: "flex-1 rounded-lg border border-border py-2.5 font-semibold", children: "إلغاء" }),
      /* @__PURE__ */ jsxs("button", { type: "submit", disabled: busy, className: "flex-1 rounded-lg gradient-primary py-2.5 font-bold text-primary-foreground flex items-center justify-center gap-2 disabled:opacity-60", children: [
        busy ? /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsx(Upload, { className: "h-4 w-4" }),
        "حفظ"
      ] })
    ] })
  ] }) });
}
function EpisodesPanel({
  title,
  onClose
}) {
  const [list, setList] = useState([]);
  const [season, setSeason] = useState("1");
  const [num, setNum] = useState("1");
  const [name, setName] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const refresh = async () => {
    const {
      data
    } = await supabase.from("episodes").select("id,season,episode_number,name,video_url").eq("title_id", title.id).order("season").order("episode_number");
    setList(data ?? []);
  };
  useEffect(() => {
    refresh();
  }, [title.id]);
  const add = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      let vUrl = videoUrl.trim();
      if (videoFile) {
        const path = `${title.id}/${crypto.randomUUID()}-${videoFile.name}`;
        const {
          error: error2
        } = await supabase.storage.from("videos").upload(path, videoFile);
        if (error2) throw error2;
        vUrl = path;
      }
      if (!vUrl) throw new Error("ارفع ملف فيديو أو ألصق رابطًا");
      const {
        error
      } = await supabase.from("episodes").insert({
        title_id: title.id,
        season: Number(season),
        episode_number: Number(num),
        name: name.trim() || null,
        video_url: vUrl
      });
      if (error) throw error;
      toast.success("تمت إضافة الحلقة");
      setName("");
      setVideoFile(null);
      setVideoUrl("");
      setNum(String(Number(num) + 1));
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "خطأ");
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ jsx("div", { className: "fixed inset-0 z-50 bg-background/80 backdrop-blur flex items-center justify-center p-4 overflow-y-auto", children: /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl border border-border w-full max-w-2xl p-6 my-8 max-h-[90vh] overflow-y-auto shadow-card", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-5", children: [
      /* @__PURE__ */ jsxs("h2", { className: "text-xl font-bold", children: [
        "حلقات: ",
        title.title
      ] }),
      /* @__PURE__ */ jsx("button", { onClick: onClose, className: "text-muted-foreground", children: "إغلاق" })
    ] }),
    /* @__PURE__ */ jsxs("form", { onSubmit: add, className: "space-y-3 bg-muted/30 rounded-xl p-4 mb-5", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsx(Field, { label: "الموسم", children: /* @__PURE__ */ jsx("input", { type: "number", value: season, onChange: (e) => setSeason(e.target.value), className: inputCls }) }),
        /* @__PURE__ */ jsx(Field, { label: "رقم الحلقة", children: /* @__PURE__ */ jsx("input", { type: "number", value: num, onChange: (e) => setNum(e.target.value), className: inputCls }) })
      ] }),
      /* @__PURE__ */ jsx(Field, { label: "اسم الحلقة (اختياري)", children: /* @__PURE__ */ jsx("input", { value: name, onChange: (e) => setName(e.target.value), className: inputCls }) }),
      /* @__PURE__ */ jsx(Field, { label: "الفيديو", children: /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsx("input", { type: "file", accept: "video/*", onChange: (e) => setVideoFile(e.target.files?.[0] ?? null), className: "text-sm" }),
        /* @__PURE__ */ jsx("input", { value: videoUrl, onChange: (e) => setVideoUrl(e.target.value), placeholder: "أو رابط mp4", className: inputCls })
      ] }) }),
      /* @__PURE__ */ jsxs("button", { type: "submit", disabled: busy, className: "w-full rounded-lg gradient-primary py-2 font-bold text-primary-foreground flex items-center justify-center gap-2 disabled:opacity-60", children: [
        busy ? /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
        "أضف الحلقة"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "space-y-2", children: list.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground text-center py-6", children: "لا توجد حلقات بعد" }) : list.map((ep) => /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between rounded-lg bg-background border border-border px-3 py-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-sm", children: [
        /* @__PURE__ */ jsxs("span", { className: "font-bold", children: [
          "م",
          ep.season,
          " • ح",
          ep.episode_number
        ] }),
        ep.name && /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground", children: [
          " — ",
          ep.name
        ] })
      ] }),
      /* @__PURE__ */ jsx("button", { onClick: async () => {
        if (!confirm("حذف هذه الحلقة؟")) return;
        await supabase.from("episodes").delete().eq("id", ep.id);
        refresh();
      }, className: "text-destructive hover:bg-destructive/10 p-1 rounded", children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" }) })
    ] }, ep.id)) })
  ] }) });
}
const inputCls = "w-full rounded-lg bg-input border border-border px-3 py-2 text-sm outline-none focus:border-primary";
function Field({
  label,
  required,
  children
}) {
  return /* @__PURE__ */ jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxs("span", { className: "text-xs font-semibold text-muted-foreground mb-1 block", children: [
      label,
      required && " *"
    ] }),
    children
  ] });
}
export {
  AdminPage as component
};
