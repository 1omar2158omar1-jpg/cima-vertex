import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";

type Title = {
  id: string;
  title: string;
  year: number | null;
  poster_url: string | null;
  quality: string | null;
  type: "movie" | "series";
};

export function TitleCard({ t }: { t: Title }) {
  return (
    <Link
      to="/watch/$id"
      params={{ id: t.id }}
      className="group relative block overflow-hidden rounded-xl bg-card shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="aspect-[2/3] overflow-hidden bg-muted">
        {t.poster_url ? (
          <img
            src={t.poster_url}
            alt={t.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground text-sm">
            بدون صورة
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-90" />
        <div className="absolute top-2 left-2 flex gap-1.5">
          {t.quality && (
            <span className="rounded-md bg-primary/90 px-2 py-0.5 text-[11px] font-bold text-primary-foreground">
              {t.quality}
            </span>
          )}
          {t.year && (
            <span className="rounded-md bg-accent/90 px-2 py-0.5 text-[11px] font-bold text-accent-foreground">
              {t.year}
            </span>
          )}
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="rounded-full bg-primary/90 p-4 shadow-glow">
            <Play className="h-6 w-6 text-primary-foreground fill-current" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 left-0 p-3">
        <h3 className="line-clamp-1 text-sm font-bold text-foreground">{t.title}</h3>
        <p className="text-xs text-muted-foreground">{t.type === "movie" ? "فيلم" : "مسلسل"}</p>
      </div>
    </Link>
  );
}
