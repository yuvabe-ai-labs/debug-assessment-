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
  // Bug 11: activePriority was missing from deps — memoized fn never updated when filter changed
  }, [tasks, searchText, activePriority]);

  const filteredTasks = applyFilters();

  // Bug 1: was `> 0` — showed empty message when tasks existed; flipped to `=== 0`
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
          // Bug 10: key={index} made React reuse component instances after deletion, bleeding isEditing state to wrong task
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
