import ListCard from "../components/ListCard";
import React, { Suspense } from "react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-base-200 p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-center glass-panel p-6 rounded-2xl bg-linear-to-r from-primary-50 to-white">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Panel de Control
            </h1>
            <p className="text-gray-500 mt-1">
              Bienvenido de nuevo, visualiza tus tickets.
            </p>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0">
            <div className="stats shadow bg-white/50 backdrop-blur-sm">
              <div className="stat place-items-center py-2 px-4">
                <div className="stat-title text-xs">Tickets</div>
                <div className="stat-value text-primary text-2xl">3</div>
              </div>
            </div>
            <button className="btn btn-primary text-white shadow-lg bg-linear-to-r from-primary-500 to-primary-600 border-none">
              + Nuevo Ticket
            </button>
          </div>
        </header>

        {/* Content Section */}
        <div className="glass-panel p-6 rounded-2xl min-h-[500px]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-700">
              Tickets Recientes
            </h2>
            <div className="join">
              <button className="join-item btn btn-sm btn-active">Todos</button>
              <button className="join-item btn btn-sm">Abiertos</button>
              <button className="join-item btn btn-sm">Cerrados</button>
            </div>
          </div>

          <Suspense
            fallback={
              <div className="flex justify-center p-10">
                <span className="loading loading-dots loading-lg text-primary"></span>
              </div>
            }
          >
            <ListCard />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
