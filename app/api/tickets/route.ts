import { NextResponse } from "next/server";
import { MockDB } from "@/app/libs/mockData";

export async function POST(request: Request) {
  const body = await request.json();
  const { title, description, priority } = body;

  const newTicket = await MockDB.createTicket({
     title,
     description,
     priority,
     status: 'open',
     // assuming current user for now as we don't have full auth context passed easily in this mock
     createdBy: "65a0f1234567890123456790" 
  });

  return NextResponse.json(newTicket);
}
