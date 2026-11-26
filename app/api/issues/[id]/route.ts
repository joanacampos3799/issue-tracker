import { IssueSchema } from "@/app/validationSchemas";
import db from "@/src/prisma/db";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request:NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const body= await request.json()
    const { id } = await params;
    const issueId = parseInt(id);
    const validation =IssueSchema.safeParse(body)
    if(!validation.success){
        return NextResponse.json(validation.error,{status:400})
    }

    const issue = await db.orm.public.Issue.where({ id: issueId }).first();
    if (!issue) {
        return NextResponse.json({ error: "Invalid Issue" }, { status: 404 });
    }

    const updatedIssue = await db.orm.public.Issue
    .where({ id: issueId })
    .update({
        title: body.title,
        description: body.description,
        status: body.status,
    });

    return NextResponse.json(updatedIssue);
}

export async function DELETE(request:NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const issueId = parseInt(id);
    const issue = await db.orm.public.Issue.where({ id: issueId }).first();
    if (!issue) {
        return NextResponse.json({ error: "Invalid Issue" }, { status: 404 });
    }

    await db.orm.public.Issue
    .where({ id: issueId })
    .delete();
    return NextResponse.json({}, { status: 200 });
}
