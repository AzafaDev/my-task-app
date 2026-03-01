import { prisma } from "@/lib/prisma";
import { create } from "zustand";

export type Task = {
  id: string;
  title: string;
  isCompleted: boolean;
  createdAt: Date;
};

interface UseTaskStore {
  tasks: Task[] | null;
  fetchTasks: () => Promise<void>;
}

export const useTaskStore = create<UseTaskStore>((set) => ({
  tasks: null,
  fetchTasks: async () => {
    try {
      const response = await prisma.task.findMany();
      console.log(response);
    } catch (error: any) {
      console.log("Error in fetchTasks: ", error.message);
    }
  },
}));
