"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateTicketModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "low",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        setIsOpen(false);
        setFormData({ title: "", description: "", priority: "low" });
        router.refresh();
      }
    } catch (error) {
      console.error("Failed to create ticket", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="px-6 py-2 bg-black text-white font-bold uppercase border-2 border-black hover:bg-gray-800 shadow-[4px_4px_0px_0px_rgba(150,150,150,1)] transition-transform active:translate-y-1 active:translate-x-1 active:shadow-none flex items-center gap-2"
      >
        <span className="text-xl leading-none">+</span> New Ticket
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/20 backdrop-grayscale transition-opacity"
        onClick={() => setIsOpen(false)}
      ></div>

      {/* System Window Style */}
      <div className="bg-[#e0e0e0] w-full max-w-lg border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative z-10">
        {/* Window Title Bar */}
        <div className="bg-blue-700 text-white px-2 py-1 flex justify-between items-center border-b-2 border-black">
          <span className="font-bold font-mono text-sm tracking-wider">
            SYSTEM.EXE - NEW TICKET
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="w-6 h-6 bg-[#c0c0c0] text-black font-bold border-2 border-r-black border-b-black border-t-white border-l-white flex items-center justify-center leading-none active:border-t-black active:border-l-black active:border-r-white active:border-b-white"
          >
            X
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-black uppercase block">
              Subject_Line:
            </label>
            <input
              type="text"
              required
              className="w-full bg-white text-black border-2 border-black p-2 font-mono shadow-[4px_4px_0px_0px_#c0c0c0] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all outline-none"
              placeholder="ERROR_CODE_404"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-black uppercase block">
              Priority_Level:
            </label>
            <div className="flex gap-4 p-2 border-2 border-dashed border-gray-400 bg-gray-100">
              {["low", "medium", "high"].map((p) => (
                <label
                  key={p}
                  className="cursor-pointer flex items-center gap-2"
                >
                  <input
                    type="radio"
                    name="priority"
                    value={p}
                    checked={formData.priority === p}
                    onChange={(e) =>
                      setFormData({ ...formData, priority: e.target.value })
                    }
                    className="radio rounded-none border-2 border-black checked:bg-black w-4 h-4"
                  />
                  <span className="capitalize text-black font-mono font-bold">
                    {p}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-black uppercase block">
              Error_Log / Description:
            </label>
            <textarea
              required
              className="w-full bg-white text-black border-2 border-black p-2 font-mono h-32 shadow-[4px_4px_0px_0px_#c0c0c0] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all outline-none resize-none"
              placeholder="Describe the anomaly..."
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          <div className="flex justify-end gap-4 pt-4 border-t-2 border-gray-400">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-6 py-2 bg-gray-300 text-black border-2 border-black font-bold uppercase shadow-[2px_2px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-orange-500 text-white border-2 border-black font-bold uppercase shadow-[2px_2px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              {loading ? "Processing..." : "Submit_Data"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
