import db, { statuses } from "@/src/prisma/db";
import IssueToolbar from "./IssueToolbar";
import { connection } from "next/server";
import Pagination from "../components/Pagination";
import IssuesTable, { columnsValues, IssueQuery } from "./IssuesTable";
import { Flex } from "@radix-ui/themes";
import { Metadata } from "next";

const IssuesPage = async ({
  searchParams,
}: {
  searchParams: Promise<IssueQuery>;
}) => {
  await connection();
  const searchParamsResult = await searchParams;
  const page = parseInt(searchParamsResult.page) || 1;
  const pageSize = 10;

  const status = statuses.includes(searchParamsResult.status)
    ? searchParamsResult.status
    : undefined;

  const sortColumn = columnsValues.includes(searchParamsResult.orderBy)
    ? searchParamsResult.orderBy
    : undefined;

  let query = db.orm.public.Issue.where({ status });

  if (sortColumn) {
    query = query.orderBy((issue) =>
      searchParamsResult.orderDirection === "desc"
        ? issue[sortColumn].desc()
        : issue[sortColumn].asc(),
    );
  }

  const [countResult, issues] = await Promise.all([
    db.orm.public.Issue.where({ status }).aggregate((a) => ({
      total: a.count(),
    })),
    query
      .offset((page - 1) * pageSize)
      .limit(pageSize)
      .all(),
  ]);

  const issuesCount = countResult.total;

  return (
    <Flex direction="column" gap="3">
      <IssueToolbar />
      <IssuesTable searchParams={searchParams} issues={issues} />
      <Pagination
        pageSize={pageSize}
        currentPage={page}
        itemCount={issuesCount}
      />
    </Flex>
  );
};

export default IssuesPage;

export const metadata: Metadata = {
  title: "Issue Tracker - Issues List",
  description: "view all project issues",
};
