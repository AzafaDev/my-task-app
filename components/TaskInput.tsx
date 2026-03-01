"use client";
function SubmitButton() {
  const { pending } = useFormStatus();
  
  return (
    <button
      type="submit"
      disabled={pending}
      className={`px-6 py-2.5 rounded-xl font-bold transition-all duration-200 
        ${pending 
          ? "bg-gray-400 cursor-not-allowed scale-95" 
          : "bg-blue-600 hover:bg-blue-700 active:scale-95 text-white shadow-lg shadow-blue-500/30"
        } w-full sm:w-auto flex items-center justify-center gap-2`}
    >
      {pending ? (
        <>
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Proses...
        </>
      ) : (
        "Tambah Tugas"
      )}
    </button>
  );
}

import { createTaskAction } from "@/lib/actions";
import { useRef } from "react";
import { useFormStatus } from "react-dom";

export default function TaskInput() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <div className="group relative">
      <div className="absolute -inset-0.5 bg-linear-to-r from-blue-500 to-indigo-500 rounded-2xl blur opacity-0 group-focus-within:opacity-20 transition duration-500"></div>
      
      <form
        ref={formRef}
        action={async (formData) => {
          await createTaskAction(formData);
          formRef.current?.reset();
        }}
        className="relative flex flex-col sm:flex-row gap-3 bg-white dark:bg-gray-950 p-2 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm focus-within:shadow-md transition-shadow"
      >
        <div className="flex-1 relative flex items-center">
          <span className="absolute left-4 text-gray-400">📝</span>
          <input
            type="text"
            name="title"
            required
            placeholder="Apa yang ingin kamu kerjakan hari ini?"
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-transparent outline-none text-sm placeholder:text-gray-400 dark:placeholder:text-gray-600"
          />
        </div>
        
        <SubmitButton />
      </form>
    </div>
  );
}