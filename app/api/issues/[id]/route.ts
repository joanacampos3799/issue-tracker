import { PatchIssueSchema } from "@/app/validationSchemas";
import { auth } from "@/auth";
import db from "@/src/prisma/db";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request:NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const session =  await auth()
    if(!session){
        return NextResponse.json({},{status: 401})
    }
    const body= await request.json()
    const { id } = await params;
    const issueId = parseInt(id);
    const validation =PatchIssueSchema.safeParse(body)
    if(!validation.success){
        return NextResponse.json(validation.error,{status:400})
    }
    const {title, description, status, assignedToUserId} = body;
    if(assignedToUserId){
       const user = await db.orm.public.User.where({id: assignedToUserId}).first()
       if(!user)
        return NextResponse.json({error: 'Invalid User'}, {status: 400})
    }
    const issue = await db.orm.public.Issue.where({ id: issueId }).first();
    if (!issue) {
        return NextResponse.json({ error: "Invalid Issue" }, { status: 404 });
    }

    const updatedIssue = await db.orm.public.Issue
    .where({ id: issueId })
    .update({
        title,
        description,
        status,
        assignedToUserId
    });

    return NextResponse.json(updatedIssue);
}

export async function DELETE(request:NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const session =  await auth()
        if(!session){
            return NextResponse.json({},{status: 401})
        }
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
