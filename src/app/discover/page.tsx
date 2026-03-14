import ShowCard from "@/components/shows/ShowCard";
import { getTrendingShows } from "@/lib/tmdb";

export default async function DiscoverPage() {
  const data = await getTrendingShows();

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-[0.2em] text-red-400">
            Binge-Buddy
          </p>
          <h1 className="text-4xl font-bold">Trending Shows</h1>
          <p className="text-zinc-400">
            Explore what everyone is watching this week.
          </p>
        </div>

        {data.results.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-zinc-400">
            No trending shows found.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {data.results.map((show) => (
              <ShowCard key={show.id} show={show} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}