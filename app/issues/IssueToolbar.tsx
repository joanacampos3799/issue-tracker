import { Button, Flex } from "@radix-ui/themes";
import Link from "next/link";
import React, { Suspense } from "react";
import IssueStatusFilter from "./IssueStatusFilter";
import Skeleton from "../components/Skeleton";

const IssueToolbar = () => {
  return (
    <Flex justify="between">
      <Suspense fallback={<Skeleton width="5rem" />}>
        <IssueStatusFilter />
      </Suspense>
      <Button>
        <Link href="/issues/new">Add Issue</Link>
      </Button>
    </Flex>
  );
};

export default IssueToolbar;
