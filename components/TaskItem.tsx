"use client";

import { deleteTaskAction, toggleTaskAction } from "@/lib/actions";
import { useTransition } from "react";

interface TaskItemProps {
  id: string;
  title: string;
  isCompleted: boolean;
}

export default function TaskItem({ title, isCompleted, id }: TaskItemProps) {
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    startTransition(async () => {
      await toggleTaskAction(id, isCompleted);
    });
  };

  const handleDelete = () => {
    startTransition(async () => {
      await deleteTaskAction(id);
    });
  };

  return (
    <div
      className={`
        group flex items-center justify-between p-4 rounded-2xl border transition-all duration-300
        ${
          isCompleted
            ? "bg-gray-50/50 dark:bg-gray-900/20 border-gray-100 dark:border-gray-800"
            : "bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md hover:border-blue-200 dark:hover:border-blue-900/50"
        }
        ${isPending ? "opacity-70 cursor-wait" : "opacity-100"}
      `}
    >
      <div className="flex items-center gap-4 flex-1">
        <div className="relative flex items-center justify-center">
          <input
            type="checkbox"
            checked={isCompleted}
            disabled={isPending}
            onChange={handleToggle}
            className={`
              peer h-6 w-6 cursor-pointer appearance-none rounded-full border-2 transition-all
              ${
                isCompleted
                  ? "bg-blue-600 border-blue-600"
                  : "bg-transparent border-gray-300 dark:border-gray-600 hover:border-blue-500"
              }
              disabled:cursor-not-allowed disabled:opacity-50
            `}
          />
          <svg
            className={`absolute h-3.5 w-3.5 text-white pointer-events-none transition-transform duration-200 ${isCompleted ? "scale-100" : "scale-0"}`}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <span
          className={`text-sm sm:text-base font-medium transition-all duration-500 truncate
            ${
              isCompleted
                ? "text-gray-400 dark:text-gray-500 line-through decoration-blue-500/50 decoration-2"
                : "text-gray-700 dark:text-gray-200"
            }
          `}
        >
          {title}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleDelete}
          disabled={isPending}
          className={`
            p-2 rounded-xl text-red-500 transition-all duration-200
            hover:bg-red-50 dark:hover:bg-red-950/30
            sm:opacity-0 sm:group-hover:opacity-100
            ${isPending ? "opacity-50" : "opacity-100"}
          `}
          title="Hapus Tugas"
        >
          {isPending ? (
            <span className="w-4 h-4 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin inline-block" />
          ) : (
            <>
              <span className="hidden sm:inline-block text-xs font-bold mr-1">
                Hapus
              </span>
              <span className="text-lg">🗑️</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
