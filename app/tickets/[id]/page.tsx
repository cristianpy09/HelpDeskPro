import { MockDB } from "@/app/libs/mockData";
import Navbar from "@/app/components/Navbar";
import CommentSection from "@/app/components/CommentSection";
import TicketControls from "@/app/components/TicketControls";
import React from "react";

export default async function TicketDetail({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { id } = await params;
  const search = await searchParams;
  const role = search?.role;

  const CLIENT_ID = "65a0f1234567890123456790";
  const AGENT_ID = "65a0f1234567890123456789";

  const effectiveRole = role === "agent" ? "agent" : "client";
  const effectiveUserId = role === "agent" ? AGENT_ID : CLIENT_ID;

  const tickets = await MockDB.getTickets();
  const rawTicket = tickets.find((t: any) => t._id.toString() === id);
  const rawComments = await MockDB.getComments(id);

  if (!rawTicket) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfbf7] text-black font-black uppercase">
        Error_404: Ticket_Not_Found
      </div>
    );
  }

  // Manually serialize to plain object for Client Components
  const ticket = {
    ...rawTicket,
    _id: rawTicket._id.toString(),
    createdBy: rawTicket.createdBy.toString(),
    assignedTo: rawTicket.assignedTo?.toString(),
    createdAt: rawTicket.createdAt.toISOString(),
    updatedAt: rawTicket.updatedAt.toISOString(),
  };

  const comments = rawComments.map((c: any) => ({
    ...c,
    _id: c._id.toString(),
    ticketId: c.ticketId.toString(),
    author: c.author.toString(),
    createdAt: c.createdAt.toISOString(),
  }));

  return (
    <div className="min-h-screen bg-[#fdfbf7] font-mono">
      <Navbar role={effectiveRole} />

      <div className="max-w-4xl mx-auto pt-24 px-4 pb-12">
        {/* Breadcrumb / Back */}
        <div className="mb-6">
          <a
            href={effectiveRole === "agent" ? "/dashboardAgent" : "/dashboard"}
            className="text-black hover:bg-black hover:text-white inline-block px-2 py-1 border-2 border-transparent hover:border-black transition-all font-bold uppercase"
          >
            {"<"} Return_to_Dashboard
          </a>
        </div>

        {/* Ticket Header - Retro File Folder Style */}
        <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative">
          <div className="bg-black text-white px-4 py-2 flex justify-between items-center">
            <span className="font-bold tracking-wider uppercase">
              TICKET_FILE: {ticket._id.toString().slice(-6)}
            </span>
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full border border-white"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full border border-white"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full border border-white"></div>
            </div>
          </div>

          <div className="p-8">
            <TicketControls
              ticket={ticket}
              currentUserRole={effectiveRole}
              currentUserId={effectiveUserId}
            />

            <div className="flex justify-between items-start mb-6 border-b-4 border-black pb-4 border-double">
              <div className="flex gap-4">
                <span className="px-4 py-1 border-2 border-black bg-gray-200 text-black font-black uppercase text-sm">
                  STATUS: {ticket.status}
                </span>
                <span className="px-4 py-1 border-2 border-black bg-black text-white font-black uppercase text-sm shadow-[2px_2px_0px_0px_#999]">
                  PRIORITY: {ticket.priority}
                </span>
              </div>
              <span className="text-gray-500 font-bold uppercase text-xs">
                ID_REF: {ticket._id.toString()}
              </span>
            </div>

            <h1 className="text-4xl font-black text-black mb-6 uppercase tracking-tight">
              {ticket.title}
            </h1>

            <div className="bg-gray-50 p-6 border-2 border-black font-mono text-lg leading-relaxed shadow-[4px_4px_0px_0px_#ccc]">
              {ticket.description}
            </div>
          </div>

          {/* Info Bar */}
          <div className="bg-gray-100 p-6 border-t-4 border-black flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-black border-2 border-white shadow-[2px_2px_0px_0px_#000] flex items-center justify-center">
                <span className="text-white font-black text-xl">U</span>
              </div>
              <div>
                <span className="block text-xs font-bold uppercase text-gray-500">
                  Reported_By
                </span>
                <span className="block text-black font-black uppercase">
                  User_ID_{ticket.createdBy.toString().slice(-4)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="block text-xs font-bold uppercase text-gray-500">
                Date_Logged
              </span>
              <span className="block text-black font-black uppercase">
                {new Date(ticket.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        {/* Comments */}
        <CommentSection
          ticketId={id}
          initialComments={comments}
          currentUser={effectiveUserId}
        />
      </div>
    </div>
  );
}
