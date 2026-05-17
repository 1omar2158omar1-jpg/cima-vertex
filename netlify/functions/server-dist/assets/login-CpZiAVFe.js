import { jsx, jsxs } from "react/jsx-runtime";
import { useNavigate, Navigate } from "@tanstack/react-router";
import { useState } from "react";
import { u as useAuth } from "./router-Dtu-TNdS.js";
import { Film, Loader2 } from "lucide-react";
import "@tanstack/react-query";
import "sonner";
import "./client-BJ-vm1qO.js";
import "@supabase/supabase-js";
function LoginPage() {
  const {
    signIn,
    user,
    loading
  } = useAuth();
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  if (!loading && user) return /* @__PURE__ */ jsx(Navigate, { to: "/" });
  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const {
      error
    } = await signIn(username.trim(), password);
    setBusy(false);
    if (error) setErr("اسم المستخدم أو كلمة المرور غير صحيحة");
    else nav({
      to: "/"
    });
  };
  return /* @__PURE__ */ jsx("main", { className: "min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-[radial-gradient(ellipse_at_top,_oklch(0.66_0.22_25_/_0.15),_transparent_60%)]", children: /* @__PURE__ */ jsxs("div", { className: "w-full max-w-md", children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-8 text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "inline-flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary shadow-glow mb-4", children: /* @__PURE__ */ jsx(Film, { className: "h-8 w-8 text-primary-foreground" }) }),
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-extrabold", children: "أهلاً بعودتك" }),
      /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "سجّل دخولك للمشاهدة" })
    ] }),
    /* @__PURE__ */ jsxs("form", { onSubmit, className: "rounded-2xl bg-card/80 backdrop-blur p-6 shadow-card border border-border space-y-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "text-sm font-semibold mb-1.5 block", children: "اسم المستخدم" }),
        /* @__PURE__ */ jsx("input", { type: "text", value: username, onChange: (e) => setUsername(e.target.value), required: true, autoComplete: "username", className: "w-full rounded-lg bg-input border border-border px-4 py-2.5 text-foreground outline-none focus:border-primary transition-colors", placeholder: "مثال: Bebo" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "text-sm font-semibold mb-1.5 block", children: "كلمة المرور" }),
        /* @__PURE__ */ jsx("input", { type: "password", value: password, onChange: (e) => setPassword(e.target.value), required: true, autoComplete: "current-password", className: "w-full rounded-lg bg-input border border-border px-4 py-2.5 text-foreground outline-none focus:border-primary transition-colors", placeholder: "••••••••" })
      ] }),
      err && /* @__PURE__ */ jsx("p", { className: "text-sm text-destructive bg-destructive/10 rounded-lg px-3 py-2", children: err }),
      /* @__PURE__ */ jsxs("button", { type: "submit", disabled: busy, className: "w-full rounded-lg gradient-primary py-2.5 font-bold text-primary-foreground shadow-glow disabled:opacity-60 flex items-center justify-center gap-2", children: [
        busy && /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }),
        "دخول"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-center text-xs text-muted-foreground pt-2", children: "منصة خاصة — لا يوجد تسجيل عام" })
    ] })
  ] }) });
}
export {
  LoginPage as component
};
