import { NextResponse } from "next/server";
import Ticket from "@/app/models/tickets";
import dbConnect from "@/app/libs/dbConnect";

// GET /api/tickets
export async function GET() {
  await dbConnect();
  const tickets = await Ticket.find({});
  return NextResponse.json(tickets);
}

// POST /api/tickets
export async function POST(req: Request) {
  await dbConnect();
  const body = await req.json();
  const ticket = await Ticket.create(body);
  return NextResponse.json(ticket, { status: 201 });
}
