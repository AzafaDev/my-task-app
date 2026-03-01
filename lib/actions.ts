"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "./prisma";

const createTaskAction = async (formData: FormData) => {
  const title = formData.get("title") as string;
  if (!title || title.trim() === "") return;
  const newTask = await prisma.task.create({
    data: {
      title: title,
    },
  });
  console.log(newTask);
  revalidatePath("/");
};

const deleteTaskAction = async (id: string) => {
  try {
    await prisma.task.delete({
      where: {
        id,
      },
    });
    revalidatePath("/");
  } catch (error: any) {
    console.log("Error in deleteTaskAction: ", error.message);
  }
};

const toggleTaskAction = async (id: string, isCompleted: boolean) => {
  try {
    await prisma.task.update({
      where: {
        id,
      },
      data: {
        isCompleted: !isCompleted,
      },
    });
    revalidatePath("/");
  } catch (error) {
    console.log("Error in toggleTaskAction: ", error);
  }
};

export { createTaskAction, deleteTaskAction, toggleTaskAction };
