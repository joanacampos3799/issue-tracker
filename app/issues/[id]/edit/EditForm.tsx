"use client";

import dynamic from "next/dynamic";
import IssueFormSkeleton from "../../_components/IssueFormSkeleton";
import { Issue } from "@/src/prisma/db";

const IssueForm = dynamic(() => import("../../_components/IssueForm"), {
  ssr: false,
  loading: () => <IssueFormSkeleton />,
});

function EditIssueForm({ issue }: { issue: Issue }) {
  return <IssueForm issue={issue} />;
}

export default EditIssueForm;
