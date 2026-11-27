import {NextResponse, NextRequest} from "next/server";
import db from "@/src/prisma/db";
import { IssueSchema } from "../../validationSchemas";
import { auth } from "@/auth";

export async function POST(request: NextRequest) {
    const session =  await auth()
    if(!session){
        return NextResponse.json({},{status: 401})
    }
    const body = await request.json();
    const validation = IssueSchema.safeParse(body);
    if (!validation.success) {
        return NextResponse.json(validation.error, {status: 400});
    }

    const newIssue = await db.orm.public.Issue.create({
  title: body.title,
  description: body.description,
});
    return NextResponse.json(newIssue, {status: 201});
}