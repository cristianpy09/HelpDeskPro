import ListCard from "../components/ListCard";
import React, { Suspense } from "react";
import Navbar from "../components/Navbar";
import CreateTicketModal from "../components/CreateTicketModal";
import { MockDB } from "../libs/mockData";
// import { getServerSession } from "next-auth"; // If using next-auth properly

export default async function Dashboard() {
  // Mocking session retrieval for 'client' role
  // In real app: const session = await getServerSession(authOptions);
  // const userEmail = session?.user?.email;
  // const user = await MockDB.findUserByEmail("client@blabs.com"); // Hardcoded for this task constraint

  // Actually, let's just use the ID we know is 'client' from mockData.ts
  // Client ID: 65a0f1234567890123456790
  const CLIENT_ID = "65a0f1234567890123456790";

  const allTickets = await MockDB.getTickets();
  // Filter for Client: Only show tickets created by them and serialize
  const clientTickets = allTickets
    .filter((t: any) => t.createdBy.toString() === CLIENT_ID)
    .map((t: any) => ({
      ...t,
      _id: t._id.toString(),
      createdBy: t.createdBy.toString(),
      assignedTo: t.assignedTo?.toString(),
      createdAt: t.createdAt.toISOString(),
      updatedAt: t.updatedAt.toISOString(),
    }));

  return (
    <div className="min-h-screen bg-[#fdfbf7]">
      <Navbar role="client" />

      <div className="max-w-7xl mx-auto pt-24 px-4 md:px-8 pb-10 space-y-8">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-end border-b-4 border-black pb-6">
          <div>
            <h1 className="text-5xl font-black text-black uppercase tracking-tighter mb-2">
              Dashboard
            </h1>
            <p className="text-gray-600 text-lg font-mono">
              // Client_View_Mode: User_Only
            </p>
          </div>

          <div className="flex items-center gap-4 mt-6 md:mt-0">
            <div className="bg-white px-6 py-3 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center">
              <span className="text-xs text-black uppercase font-bold tracking-wider">
                My_Tickets
              </span>
              <span className="text-3xl font-black text-black">
                {clientTickets.length}
              </span>
            </div>
            <CreateTicketModal />
          </div>
        </header>

        {/* Content Section */}
        <main className="space-y-6">
          <div className="flex justify-between items-center border-l-4 border-black pl-4 py-2 bg-gray-100">
            <h2 className="text-xl font-bold text-black uppercase">
              My Activity
            </h2>
          </div>

          <Suspense
            fallback={
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-64 border-2 border-black border-dashed bg-gray-50 flex items-center justify-center font-mono text-gray-400"
                  >
                    LOADING_DATA...
                  </div>
                ))}
              </div>
            }
          >
            <ListCard tickets={clientTickets} role="client" />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
