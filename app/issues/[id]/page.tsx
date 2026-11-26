import db from "@/src/prisma/db";
import { Box, Grid } from "@radix-ui/themes";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import EditIssueButton from "./EditIssueButton";
import IssueDetails from "./IssueDetails";

interface Props {
  params: Promise<{ id: string }>;
}
const IssueDetailPage = async ({ params }: Props) => {
  await connection();
  const issue = await db.orm.public.Issue.where({
    id: parseInt((await params).id),
  }).first();
  if (!issue) {
    notFound();
  }
  return (
    <Grid columns={{ initial: "1", md: "2" }} gap="5">
      <Box>
        <IssueDetails issue={issue} />
      </Box>
      <Box>
        <EditIssueButton issueId={issue.id} />
      </Box>
    </Grid>
  );
};

export default IssueDetailPage;
