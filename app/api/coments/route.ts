import { NextResponse } from "next/server";

import Comment from "@/app/models/coments";
import dbConnect from "@/app/libs/dbConnect";

// GET /api/comments?ticketId=xxx
export async function GET(req: Request) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const ticketId = searchParams.get("ticketId");
  const comments = ticketId
    ? await Comment.find({ ticketId }).sort({ createdAt: 1 })
    : await Comment.find({});
  return NextResponse.json(comments);
}

// POST /api/comments
export async function POST(req: Request) {
  await dbConnect();
  const body = await req.json();
  const comment = await Comment.create(body);
  return NextResponse.json(comment, { status: 201 });
}
