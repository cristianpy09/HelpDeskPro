import React, { Suspense } from "react";
import Navbar from "../components/Navbar";
import ListCard from "../components/ListCard";
import { MockDB } from "../libs/mockData";

export default async function AgentDashboard() {
  // Agent fetches ALL tickets
  const rawTickets = await MockDB.getTickets();
  const allTickets = rawTickets.map((t: any) => ({
    ...t,
    _id: t._id.toString(),
    createdBy: t.createdBy.toString(),
    assignedTo: t.assignedTo?.toString(),
    createdAt: t.createdAt.toISOString(),
    updatedAt: t.updatedAt.toISOString(),
  }));

  // Calculate stats
  const criticalCount = allTickets.filter(
    (t: any) => t.priority === "high",
  ).length;
  const openCount = allTickets.filter((t: any) => t.status === "open").length;

  return (
    <div className="min-h-screen bg-[#fdfbf7]">
      <Navbar role="agent" />

      <div className="max-w-7xl mx-auto pt-24 px-4 md:px-8 pb-10 space-y-8">
        {/* Header */}
        <header className="border-4 border-black p-8 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h1 className="text-4xl font-black text-black uppercase tracking-tighter mb-2">
                Agent Command Center
              </h1>
              <p className="text-gray-500 font-bold font-mono uppercase">
                // System_Status: Operational
              </p>
            </div>

            <div className="flex gap-4">
              <div className="bg-red-100 px-5 py-2 border-2 border-black shadow-[4px_4px_0px_0px_#000] text-center">
                <span className="block text-3xl font-black text-red-600">
                  {criticalCount}
                </span>
                <span className="text-xs font-bold uppercase">Critical</span>
              </div>
              <div className="bg-blue-100 px-5 py-2 border-2 border-black shadow-[4px_4px_0px_0px_#000] text-center">
                <span className="block text-3xl font-black text-blue-600">
                  {openCount}
                </span>
                <span className="text-xs font-bold uppercase">Open</span>
              </div>
            </div>
          </div>
        </header>

        {/* Filters & Content */}
        <main className="space-y-6">
          <div className="flex items-center gap-4 border-b-2 border-black border-dashed pb-4 overflow-x-auto">
            <span className="text-black font-black text-sm uppercase whitespace-nowrap">
              Filter_View:
            </span>
            <button className="px-4 py-1 bg-black text-white text-sm font-bold uppercase border-2 border-black hover:shadow-none shadow-[2px_2px_0px_0px_#888] transition-all">
              All
            </button>
            {/* Filter buttons here would ideally effectively query via searchParams in a real app, keeping simple for now */}
          </div>

          <Suspense
            fallback={
              <div className="text-center text-black font-mono font-bold py-20 bg-gray-100 border-2 border-black">
                SCANNING_DATABASE...
              </div>
            }
          >
            <ListCard tickets={allTickets} role="agent" />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
