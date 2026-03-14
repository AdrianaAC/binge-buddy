type Props = {
  params: Promise<{ id: string }>;
};

export default async function ShowDetailsPage({ params }: Props) {
  const { id } = await params;

  return <div className="p-6 text-xl">Show details for {id}</div>;
}