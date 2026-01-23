import { NextResponse } from "next/server";
import { MockDB } from "@/app/libs/mockData";
// import Ticket from "@/app/models/tickets";
// import dbConnect from "@/app/libs/dbConnect";

// GET /api/tickets
export async function GET() {
  // await dbConnect();
  // const tickets = await Ticket.find({});
  const tickets = await MockDB.getTickets();
  return NextResponse.json(tickets);
}

// POST /api/tickets
export async function POST(req: Request) {
  // await dbConnect();
  const body = await req.json();
  // const ticket = await Ticket.create(body);
  const ticket = await MockDB.createTicket(body);
  return NextResponse.json(ticket, { status: 201 });
}
