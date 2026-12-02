import { Button, Flex } from "@radix-ui/themes";
import Link from "next/link";
import React, { Suspense } from "react";
import IssueStatusFilter from "./IssueStatusFilter";

const IssueToolbar = () => {
  return (
    <Flex justify="between">
      <Suspense fallback={<div className="h-8 w-40" />}>
        <IssueStatusFilter />
      </Suspense>
      <Button>
        <Link href="/issues/new">Add Issue</Link>
      </Button>
    </Flex>
  );
};

export default IssueToolbar;
