import {NextResponse, NextRequest} from "next/server";
import {z} from "zod";
import db from "@/src/prisma/db";

const schema = z.object({
    title: z.string().min(1).max(255),
    description: z.string().min(1)
});

export async function POST(request: NextRequest) {
    const body = await request.json();
    const validation = schema.safeParse(body);
    if (!validation.success) {
        return NextResponse.json(validation.error, {status: 400});
    }

    const newIssue = await db.orm.public.Issue.create({
  title: body.title,
  description: body.description,
});
    return NextResponse.json(newIssue, {status: 201});
}