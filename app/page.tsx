import LatestIssues from "./LatestIssues";
import db from "@/src/prisma/db";
import IssueSummary from "./IssueSummary";
import IssueChart from "./IssueChart";
import { Flex, Grid } from "@radix-ui/themes";

import { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import Skeleton from "./components/Skeleton";

async function DashboardContent() {
  await connection();

  const [openResult, ipResult, closedResult] = await Promise.all([
    db.orm.public.Issue.where({ status: "OPEN" }).aggregate((a) => ({
      total: a.count(),
    })),
    db.orm.public.Issue.where({ status: "IN_PROGRESS" }).aggregate((a) => ({
      total: a.count(),
    })),
    db.orm.public.Issue.where({ status: "CLOSED" }).aggregate((a) => ({
      total: a.count(),
    })),
  ]);

  const openIssues = openResult.total;
  const ipIssues = ipResult.total;
  const closedIssues = closedResult.total;

  return (
    <Grid columns={{ initial: "1", md: "2" }} gap="5">
      <Flex direction="column" gap="5">
        <IssueSummary
          open={openIssues}
          inProgress={ipIssues}
          closed={closedIssues}
        />
        <IssueChart
          open={openIssues}
          inProgress={ipIssues}
          closed={closedIssues}
        />
      </Flex>

      <LatestIssues />
    </Grid>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<Skeleton height="20rem" />}>
      <DashboardContent />
    </Suspense>
  );
}

export const metadata: Metadata = {
  title: "Issue Tracker - Dashboard",
  description: "view a summary of project issues",
};
