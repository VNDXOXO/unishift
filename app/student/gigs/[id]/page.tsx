import { MOCK_GIGS } from "../../data/mockData";
import GigDetailClient from "./GigDetailClient";

export function generateStaticParams() {
  return MOCK_GIGS.map((gig) => ({ id: gig.id }));
}

export default async function GigDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GigDetailClient gigId={id} />;
}
