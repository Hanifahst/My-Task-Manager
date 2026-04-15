import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskStats = () => {
  const { tasks } = useContext(TaskContext);
  const finished = tasks.filter(t => t.completed).length;
  return <p>Status: {finished} selesai dari {tasks.length} total tugas.</p>;
};
export default TaskStats;