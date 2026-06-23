'use client'   // since this is client component i need to put use client as we are making use of useState
import { useState } from "react";
import { Task } from "@/types/task";

interface StatsPanelProps {
  tasks: Task[];
}

export function StatsPanel({ tasks }: StatsPanelProps) {
  const [showDetails, setShowDetails] = useState(false);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const byPriority = {
    high: tasks.filter((t) => t.priority === "high").length,
    medium: tasks.filter((t) => t.priority === "medium").length,
    low: tasks.filter((t) => t.priority === "low").length,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-zinc-900 rounded-lg border border-zinc-800 text-center">
          <p className="text-3xl font-bold text-white">{total}</p>
          <p className="text-xs text-zinc-500 mt-1">Total Tasks</p>
        </div>
        <div className="p-4 bg-zinc-900 rounded-lg border border-zinc-800 text-center">
          <p className="text-3xl font-bold text-green-400">{completed}</p>
          <p className="text-xs text-zinc-500 mt-1">Completed</p>
        </div>
        <div className="p-4 bg-zinc-900 rounded-lg border border-zinc-800 text-center">
          <p className="text-3xl font-bold text-blue-400">{rate}%</p>
          <p className="text-xs text-zinc-500 mt-1">Completion Rate</p>
        </div>
      </div>

      <button
        onClick={() => setShowDetails(!showDetails)}
        className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
      >
        {showDetails ? "▲ Hide" : "▼ Show"} breakdown by priority
      </button>

      {showDetails && (
        <div className="space-y-2">
          {(["high", "medium", "low"] as const).map((p) => (
            <div
              key={p}
              className="flex items-center justify-between py-2 border-b border-zinc-800"
            >
              <span className="text-sm capitalize text-zinc-400">
                {p} priority
              </span>
              <span className="text-sm font-medium text-white">
                {byPriority[p]} tasks
              </span>
            </div>
          ))}
        </div>
      )}

      <a
        href="/"
        className="inline-block text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
      >
        ← Back to tasks
      </a>
    </div>
  );
}
