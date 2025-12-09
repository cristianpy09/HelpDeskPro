import React from "react";

type BadgeProps = {
  status?: "open" | "in_progress" | "resolved" | "closed";
};

export default function Badge({ status = "open" }: BadgeProps) {
  const colors: Record<string, string> = {
    open: "primary",
    in_progress: "accent",
    resolved: "success",
    closed: "neutral",
  };

  return <div className={`badge badge-${colors[status]}`}> {status.replace("_", " ")}</div>;
}
