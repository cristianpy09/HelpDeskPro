"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function TicketControls({
  ticket,
  currentUserRole,
  currentUserId,
}: any) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  // Edit State
  const [formData, setFormData] = useState({
    title: ticket.title,
    description: ticket.description,
  });

  const isOwner = currentUserId === ticket.createdBy.toString();
  const isAgent = currentUserRole === "agent";

  const handleUpdate = async (updates: any) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/tickets/${ticket._id}`, {
        method: "PATCH",
        body: JSON.stringify(updates),
        headers: { "Content-Type": "application/json" },
      });
      if (res.ok) {
        setIsEditing(false);
        router.refresh();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (newStatus: string) => {
    handleUpdate({ status: newStatus });
  };

  if (isEditing) {
    return (
      <div className="bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_#000] mb-6">
        <div className="space-y-4">
          <input
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="w-full font-black text-2xl uppercase border-b-2 border-black outline-none"
          />
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full font-mono border-2 border-black p-2 h-32"
          />
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-1 border-2 border-black"
            >
              Cancel
            </button>
            <button
              onClick={() => handleUpdate(formData)}
              disabled={loading}
              className="px-4 py-1 bg-black text-white border-2 border-black font-bold uppercase"
            >
              Save_Changes
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-between items-center mb-6">
      <div className="flex gap-2">
        {/* Agent Controls */}
        {isAgent && (
          <div className="flex gap-2">
            <button
              onClick={() => handleStatusChange("open")}
              disabled={ticket.status === "open"}
              className="px-3 py-1 bg-blue-100 border-2 border-black text-xs font-bold uppercase hover:bg-blue-200 disabled:opacity-50"
            >
              Set Open
            </button>
            <button
              onClick={() => handleStatusChange("closed")}
              disabled={ticket.status === "closed"}
              className="px-3 py-1 bg-gray-200 border-2 border-black text-xs font-bold uppercase hover:bg-gray-300 disabled:opacity-50"
            >
              Close Ticket
            </button>
            <button
              onClick={() => handleStatusChange("resolved")}
              disabled={ticket.status === "resolved"}
              className="px-3 py-1 bg-green-100 border-2 border-black text-xs font-bold uppercase hover:bg-green-200 disabled:opacity-50"
            >
              Resolve
            </button>
          </div>
        )}
      </div>

      {/* Client Controls */}
      {isOwner && !isAgent && (
        <button
          onClick={() => setIsEditing(true)}
          className="px-4 py-2 bg-yellow-400 border-2 border-black font-bold uppercase shadow-[2px_2px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
        >
          Edit Ticket
        </button>
      )}
    </div>
  );
}
