import { Status } from "@/src/prisma/db";
import { Badge } from "@radix-ui/themes";

const statusMap: Record<
  Status,
  { label: string; color: "red" | "violet" | "green" }
> = {
  OPEN: { label: "Open", color: "red" },
  IN_PROGRESS: { label: "In Progress", color: "violet" },
  CLOSED: { label: "Closed", color: "green" },
};
const IssuesStatusBadge = ({ status }: { status: Status }) => {
  return (
    <Badge radius="large" color={statusMap[status].color}>
      {statusMap[status].label}
    </Badge>
  );
};

export default IssuesStatusBadge;
