import {NextResponse, NextRequest} from "next/server";
import db from "@/src/prisma/db";
import { createIssueSchema } from "../../validationSchemas";

export async function POST(request: NextRequest) {
    const body = await request.json();
    const validation = createIssueSchema.safeParse(body);
    if (!validation.success) {
        return NextResponse.json(validation.error, {status: 400});
    }

    const newIssue = await db.orm.public.Issue.create({
  title: body.title,
  description: body.description,
});
    return NextResponse.json(newIssue, {status: 201});
}