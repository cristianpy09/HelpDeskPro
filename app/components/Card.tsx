import React from "react";
import Link from "next/link";

type CardProps = {
  id: string;
  title: string;
  prioridad?: "high" | "medium" | "low";
  fechaCreacion?: string;
  descripcion?: string;
  status?: "open" | "in_progress" | "resolved" | "closed" | "pending_reply";
  role?: string;
};

export default function Card({
  id,
  title,
  prioridad = "low",
  fechaCreacion,
  descripcion,
  status = "open",
  role,
}: CardProps) {
  const getPriorityColor = (p: string) => {
    switch (p) {
      case "high":
        return "bg-red-500 text-white";
      case "medium":
        return "bg-yellow-400 text-black";
      case "low":
        return "bg-blue-300 text-black";
      default:
        return "bg-gray-200 text-black";
    }
  };

  const getStatusColor = (s: string) => {
    switch (s) {
      case "open":
        return "border-blue-500 text-blue-700";
      case "in_progress":
        return "border-purple-500 text-purple-700";
      case "resolved":
        return "border-green-500 text-green-700";
      case "closed":
        return "border-gray-500 text-gray-600";
      case "pending_reply":
        return "border-orange-500 text-orange-700";
      default:
        return "border-black text-black";
    }
  };

  return (
    <div className="retro-container h-full flex flex-col justify-between transition-transform hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <div>
        <div className="flex justify-between items-start mb-4 border-b-2 border-black pb-2">
          <span
            className={`px-2 py-1 text-xs uppercase font-black border-2 ${getStatusColor(status)}`}
          >
            {status.replace("_", " ")}
          </span>
          <span
            className={`px-2 py-1 text-xs uppercase font-bold border-2 border-black ${getPriorityColor(prioridad)}`}
          >
            {prioridad}
          </span>
        </div>

        <h3 className="text-xl font-black text-black mb-2 uppercase leading-tight">
          {title}
        </h3>

        <p className="text-gray-800 text-sm mb-6 font-mono border-l-4 border-gray-300 pl-3">
          {descripcion || "No description provided."}
        </p>
      </div>

      <div className="flex justify-between items-center mt-4 pt-4 border-t-2 border-black border-dashed">
        <span className="text-xs font-bold text-gray-500 uppercase">
          {fechaCreacion}
        </span>

        <Link
          href={`/tickets/${id}${role ? `?role=${role}` : ""}`}
          className="text-xs font-black uppercase text-black hover:bg-black hover:text-white px-3 py-1 border-2 border-black transition-colors"
        >
          Open -&gt;
        </Link>
      </div>
    </div>
  );
}
