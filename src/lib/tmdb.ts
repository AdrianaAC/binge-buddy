import type { TmdbListResponse, TmdbShow } from "@/types/tmdb";

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL =
  process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3";

if (!TMDB_API_KEY) {
  throw new Error("Missing TMDB_API_KEY in .env");
}

async function tmdbFetch<T>(path: string): Promise<T> {
  const separator = path.includes("?") ? "&" : "?";

  const response = await fetch(
    `${TMDB_BASE_URL}${path}${separator}api_key=${TMDB_API_KEY}`,
    {
      next: { revalidate: 3600 },
    },
  );

  if (!response.ok) {
    throw new Error(
      `TMDB request failed: ${response.status} ${response.statusText}`,
    );
  }

  return response.json();
}

export async function getTrendingShows() {
  return tmdbFetch<TmdbListResponse<TmdbShow>>("/trending/tv/week");
}

export function getTmdbImageUrl(path: string | null) {
  if (!path) return "https://via.placeholder.com/500x750?text=No+Image";

  const base =
    process.env.TMDB_IMAGE_BASE_URL || "https://image.tmdb.org/t/p/w500";

  return `${base}${path}`;
}
