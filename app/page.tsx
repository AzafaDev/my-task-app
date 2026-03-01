import TaskContainer from "@/components/TaskContainer";
import { prisma } from "@/lib/prisma";

const HomePage = async () => {
  const tasks = await prisma.task.findMany();

  return (
    <>
      <TaskContainer tasks={tasks}/>
    </>
  );
};

export default HomePage;
