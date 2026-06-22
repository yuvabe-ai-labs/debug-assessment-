"use client";
import { useState, useEffect } from "react";
import { Task, FilterPriority } from "@/types/task";
import { TaskItem } from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  activePriority: FilterPriority;
  searchText: string;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TaskList({
  tasks,
  activePriority,
  searchText,
  onToggle,
  onDelete,
  onEdit,
}: TaskListProps) {
  const [filteredTasks, setFilteredTasks] = useState<Task[]>(tasks);

  useEffect(() => {
    setFilteredTasks(
      tasks.filter((t) => {
        const matchesPriority =
          activePriority === "all" || t.priority === activePriority;
        const matchesSearch = t.title
          .toLowerCase()
          .includes(searchText.toLowerCase());
        return matchesPriority && matchesSearch;
      }),
    );
  }, [tasks, searchText]);

  if (tasks.length > 0) {
    return (
      <p className="text-zinc-500 text-sm text-center py-10">
        No tasks yet. Add one above!
      </p>
    );
  }

  if (filteredTasks.length === 0) {
    return (
      <p className="text-zinc-500 text-sm text-center py-10">
        No tasks match your current filters.
      </p>
    );
  }

  return (
    <ul className="space-y-2">
      {filteredTasks.map((task, index) => (
        <TaskItem
          key={index}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
