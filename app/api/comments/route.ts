import { NextResponse } from "next/server";
import { MockDB } from "@/app/libs/mockData";

export async function POST(request: Request) {
  const body = await request.json();
  const { ticketId, message, author } = body;

  const newComment = await MockDB.createComment({
     ticketId,
     message,
     author: author || "65a0f1234567890123456790" // Default to client if not provided
  });

  return NextResponse.json(newComment);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ticketId = searchParams.get('ticketId');
  
  const comments = await MockDB.getComments(ticketId || undefined);
  return NextResponse.json(comments);
}
