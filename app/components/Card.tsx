import React from "react";
import Button from "./Button";
import Badge from "./Badge";
import mongoose from "mongoose";

type CardProps = {
  title: string;
  prioridad?: string;
  fechaCreacion?: string;
  descripcion?: string;
  status?: "open" | "in_progress" | "resolved" | "closed";
};

export default function Card({
  title,
  prioridad,
  fechaCreacion,
  descripcion,
  status,
}: CardProps) {
  const getPriorityColor = (p?: string) => {
    switch (p) {
      case "high":
        return "badge-error";
      case "medium":
        return "badge-warning";
      case "low":
        return "badge-info";
      default:
        return "badge-ghost";
    }
  };

  return (
    <div className="card w-full bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-base-200 glass-panel">
      <div className="card-body">
        <div className="flex justify-between items-start mb-2">
          <h2 className="card-title text-primary-600">{title}</h2>
          <Badge status={status} />
        </div>

        <div className="flex gap-2 mb-4">
          <span
            className={`badge ${getPriorityColor(prioridad)} badge-outline text-xs capitalize`}
          >
            {prioridad} priority
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{descripcion}</p>

        <div className="card-actions justify-between items-end mt-auto">
          <span className="text-xs text-gray-400 font-mono">
            {fechaCreacion}
          </span>
          <Button />
        </div>
      </div>
    </div>
  );
}
