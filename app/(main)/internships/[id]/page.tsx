import { internships } from "@/lib/data";
import { notFound } from "next/navigation";
import Tabs from "@/components/internship/Tabs";
import Sidebar from "@/components/internship/Sidebar";
import PageClient from "@/components/internship/PageContent";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const job = internships.find((i) => i.id === Number(id));
  if (!job) return notFound();

  return <PageClient job={job} />;
}