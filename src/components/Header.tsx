import { Link, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { LogOut, Shield, Film } from "lucide-react";

export function Header() {
  const { user, isAdmin, signOut } = useAuth();
  const nav = useNavigate();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl font-extrabold tracking-tight">
            <span className="text-foreground">Cima</span>
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">Ve</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link to="/" className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            الرئيسية
          </Link>
          {isAdmin ? (
            <>
              <Link
                to="/admin"
                className="flex items-center gap-1.5 px-3 py-2 text-sm text-accent hover:text-accent/80 transition-colors"
              >
                <Shield className="w-4 h-4" />
                لوحة التحكم
              </Link>
              <button
                onClick={async () => {
                  await signOut();
                  nav({ to: "/" });
                }}
                className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <LogOut className="w-4 h-4" />
                خروج
              </button>
            </>
          ) : !user ? (
            <Link
              to="/login"
              className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              title="دخول الأدمن"
            >
              <Film className="w-4 h-4" />
              أدمن
            </Link>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
