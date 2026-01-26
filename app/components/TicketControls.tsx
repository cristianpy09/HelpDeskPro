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
      <div className="flex flex-wrap gap-4 items-center">
        {/* Agent Controls */}
        {isAgent && (
          <>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-black uppercase text-gray-500">
                Priority
              </span>
              <select
                value={ticket.priority}
                onChange={(e) => handleUpdate({ priority: e.target.value })}
                disabled={loading}
                className="px-3 py-1 bg-white border-2 border-black text-xs font-bold uppercase outline-none focus:bg-yellow-50"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-black uppercase text-gray-500">
                Status Actions
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleStatusChange("open")}
                  disabled={ticket.status === "open" || loading}
                  className="px-3 py-1 bg-blue-100 border-2 border-black text-xs font-bold uppercase hover:bg-blue-200 disabled:opacity-50"
                >
                  Set Open
                </button>
                <button
                  onClick={() => handleStatusChange("pending_reply")}
                  disabled={ticket.status === "pending_reply" || loading}
                  className="px-3 py-1 bg-purple-100 border-2 border-black text-xs font-bold uppercase hover:bg-purple-200 disabled:opacity-50"
                >
                  Pending Reply
                </button>
                <button
                  onClick={() => handleStatusChange("resolved")}
                  disabled={ticket.status === "resolved" || loading}
                  className="px-3 py-1 bg-green-100 border-2 border-black text-xs font-bold uppercase hover:bg-green-200 disabled:opacity-50"
                >
                  Resolve
                </button>
                <button
                  onClick={() => handleStatusChange("closed")}
                  disabled={ticket.status === "closed" || loading}
                  className="px-3 py-1 bg-gray-200 border-2 border-black text-xs font-bold uppercase hover:bg-gray-300 disabled:opacity-50"
                >
                  Close
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Agents can also edit title/description if needed, but the prompt emphasizes priority and status */}
      {isAgent && (
        <button
          onClick={() => setIsEditing(true)}
          className="px-4 py-2 bg-yellow-400 border-2 border-black font-bold uppercase shadow-[2px_2px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
        >
          Edit Details
        </button>
      )}
    </div>
  );
}
