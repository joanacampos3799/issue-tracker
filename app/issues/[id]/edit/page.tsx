import db, { Issue } from "@/src/prisma/db";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import EditIssueForm from "./EditForm";

interface Props {
  params: Promise<{ id: string }>;
}
const EditIssuePage = async ({ params }: Props) => {
  await connection();
  const issue: Issue | null = await db.orm.public.Issue.where({
    id: parseInt((await params).id),
  }).first();
  if (!issue) {
    notFound();
  }
  return <EditIssueForm issue={issue!} />;
};

export default EditIssuePage;
