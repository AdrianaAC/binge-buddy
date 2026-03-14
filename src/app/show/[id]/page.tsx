type Props = {
  params: Promise<{ id: string }>;
};

export default async function ShowDetailsPage({ params }: Props) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold">Show Details</h1>
        <p className="mt-3 text-zinc-400">TMDB show id: {id}</p>
      </div>
    </main>
  );
}