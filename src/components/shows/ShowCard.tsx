import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { getTmdbImageUrl } from "@/lib/tmdb";
import type { TmdbShow } from "@/types/tmdb";

type Props = {
  show: TmdbShow;
};

export default function ShowCard({ show }: Props) {
  return (
    <Link
      href={`/show/${show.id}`}
      className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition hover:-translate-y-1 hover:border-zinc-700"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-800">
        <Image
          src={getTmdbImageUrl(show.poster_path)}
          alt={show.name}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
        />
      </div>

      <div className="space-y-2 p-4">
        <h2 className="line-clamp-1 text-base font-semibold text-white">
          {show.name}
        </h2>

        <div className="flex items-center justify-between text-sm text-zinc-400">
          <span>{show.first_air_date?.slice(0, 4) || "Unknown"}</span>

          <span className="flex items-center gap-1">
            <Star size={14} className="fill-current" />
            {show.vote_average ? show.vote_average.toFixed(1) : "N/A"}
          </span>
        </div>
      </div>
    </Link>
  );
}