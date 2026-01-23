"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function CommentSection({
  ticketId,
  initialComments,
  currentUser,
}: any) {
  const [comments, setComments] = useState(initialComments);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        body: JSON.stringify({
          ticketId,
          message: newMessage,
          author: currentUser,
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        const newComment = await res.json();
        setComments([...comments, newComment]);
        setNewMessage("");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="retro-container mt-6 bg-gray-100">
      <h3 className="text-xl font-black text-black mb-6 uppercase border-b-4 border-black inline-block pb-1">
        Communication_Log
      </h3>

      <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {comments.length === 0 ? (
          <p className="text-gray-500 font-mono border-2 border-dashed border-gray-400 p-4 bg-white">
            No entries found in log.
          </p>
        ) : (
          comments.map((c: any) => (
            <div key={c._id.toString()} className="flex gap-4">
              <div className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center text-black font-bold font-mono shrink-0 shadow-[2px_2px_0px_0px_#000]">
                {c.author.toString().slice(-2)}
              </div>
              <div className="bg-white p-4 border-2 border-black w-full shadow-[4px_4px_0px_0px_#c0c0c0]">
                <p className="text-black text-sm mb-2 font-mono">{c.message}</p>
                <span className="text-[10px] text-gray-500 block text-right font-bold uppercase border-t border-gray-200 mt-2 pt-1">
                  {new Date(c.createdAt).toLocaleString()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <form
        onSubmit={handlePostComment}
        className="relative bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_#000]"
      >
        <label className="block text-xs font-bold uppercase mb-2 text-gray-500">
          Add Entry:
        </label>
        <textarea
          className="w-full bg-gray-50 text-black border-2 border-black p-2 font-mono min-h-[80px] outline-none focus:bg-white transition-colors"
          placeholder="Type message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <div className="flex justify-end mt-2">
          <button
            type="submit"
            disabled={loading || !newMessage.trim()}
            className="px-4 py-1 bg-black text-white font-bold uppercase border-2 border-transparent hover:bg-gray-800 disabled:opacity-50"
          >
            Send_Data
          </button>
        </div>
      </form>
    </div>
  );
}
