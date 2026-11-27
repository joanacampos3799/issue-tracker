import db from "@/src/prisma/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET (request:NextRequest){
    const users= await db.orm.public.User.orderBy((u) => u.name.asc()).all()
    return NextResponse.json(users)
}