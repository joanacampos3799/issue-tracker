import IssueForm from "../../_components/IssueForm";
import db from "@/src/prisma/db";
import { notFound } from "next/navigation";
import { connection } from "next/server";

interface Props {
  params: Promise<{ id: string }>;
}
const EditIssuePage = async ({ params }: Props) => {
  await connection();
  const issue = await db.orm.public.Issue.where({
    id: parseInt((await params).id),
  }).first();
  if (!issue) {
    notFound();
  }
  return <IssueForm issue={issue} />;
};

export default EditIssuePage;
