import { NextResponse } from "next/server";
import { MockDB } from "@/app/libs/mockData";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  
  // In a real app we would check session here to verify permissions
  // e.g. const session = await getServerSession(authOptions);
  
  const updatedTicket = await MockDB.updateTicket(id, body);
  
  if (!updatedTicket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 });
  }

  return NextResponse.json(updatedTicket);
}

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const tickets = await MockDB.getTickets();
    const ticket = tickets.find((t: any) => t._id.toString() === id);

    if (!ticket) {
        return NextResponse.json({ error: "Ticket not found"}, { status: 404 });
    }

    return NextResponse.json(ticket);
}
