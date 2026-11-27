import db, { statuses } from "@/src/prisma/db";
import IssueToolbar from "./IssueToolbar";
import { connection } from "next/server";
import Pagination from "../components/Pagination";
import IssuesTable, { columnsValues, IssueQuery } from "./IssuesTable";
import { Flex } from "@radix-ui/themes";

const IssuesPage = async ({ searchParams }: { searchParams: IssueQuery }) => {
  await connection();
  const page = parseInt(searchParams.page) || 1;
  const pageSize = 10;

  const status = statuses.includes(searchParams.status)
    ? searchParams.status
    : undefined;

  const sortColumn = columnsValues.includes(searchParams.orderBy)
    ? searchParams.orderBy
    : undefined;

  let query = db.orm.public.Issue.where({ status });

  if (sortColumn) {
    query = query.orderBy((issue) =>
      searchParams.orderDirection === "desc"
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
