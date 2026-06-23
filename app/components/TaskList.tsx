"use client";
import { useCallback } from "react";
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
  const applyFilters = useCallback(() => {
    return tasks.filter((t) => {
      const matchesPriority =
        activePriority === "all" || t.priority === activePriority;
      const matchesSearch = t.title
        .toLowerCase()
        .includes(searchText.toLowerCase());
      return matchesPriority && matchesSearch;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks, searchText]);

  const filteredTasks = applyFilters();
// here there is a conditional rendering problem was there so i added === to check if the length of the tasks is 0 or not 
  if (tasks.length === 0) {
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
      {filteredTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
