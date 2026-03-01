"use client";
import TaskInput from "@/components/TaskInput";
import TaskItem from "@/components/TaskItem";
import { useState } from "react";

export default function TaskContainer({ tasks }: { tasks: any[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [recentPage, setRecentPage] = useState(1);

  const filteredItems = tasks.filter((item: any) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const ITEMS_PER_PAGE = 5;
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const firstIndex = (recentPage - 1) * ITEMS_PER_PAGE;
  const lastIndex = firstIndex + ITEMS_PER_PAGE;
  const currentItems = filteredItems.slice(firstIndex, lastIndex);

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight bg-linear-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
          My Tasks
        </h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium">
          {tasks.length} total tugas tersimpan dalam database.
        </p>
      </header>

      <div className="space-y-6">
        <TaskInput />

        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <span className="text-gray-400 group-focus-within:text-blue-500 transition-colors">🔍</span>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setRecentPage(1);
            }}
            placeholder="Cari tugas spesifik..."
            className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
          />
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex justify-between items-end border-b border-gray-100 dark:border-gray-800 pb-2">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">
            Daftar Tugas
          </h2>
          <span className="text-xs font-semibold bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-md text-gray-500">
            {filteredItems.length} Hasil
          </span>
        </div>

        <div className="space-y-3 min-h-75">
          {filteredItems.length > 0 ? (
            currentItems.map((item: any) => (
              <TaskItem
                title={item.title}
                isCompleted={item.isCompleted}
                key={item.id}
                id={item.id}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-3">
              <span className="text-4xl">🌵</span>
              <p className="text-gray-400 text-sm">Tidak ada tugas yang ditemukan.</p>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="flex flex-col items-center gap-4 pt-8">
            <div className="flex items-center gap-1 bg-gray-50 dark:bg-gray-900 p-1.5 rounded-xl border border-gray-200 dark:border-gray-800">
              <button
                className="p-2 rounded-lg hover:bg-white dark:hover:bg-gray-800 disabled:opacity-30 transition-all"
                onClick={() => setRecentPage(recentPage - 1)}
                disabled={recentPage === 1}
              >
                ⬅️
              </button>

              <div className="flex px-2 items-center gap-2">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setRecentPage(page)}
                    className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold transition-all ${
                      recentPage === page
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                        : "hover:bg-white dark:hover:bg-gray-800 text-gray-500"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                className="p-2 rounded-lg hover:bg-white dark:hover:bg-gray-800 disabled:opacity-30 transition-all"
                onClick={() => setRecentPage(recentPage + 1)}
                disabled={recentPage === totalPages}
              >
                ➡️
              </button>
            </div>
            <p className="text-[10px] text-gray-400 uppercase tracking-tighter font-bold">
              Halaman {recentPage} dari {totalPages}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}