import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskProgress = () => {
  const { tasks } = useContext(TaskContext);
  const percentage = tasks.length === 0 ? 0 : Math.round((tasks.filter(t => 
    t.completed).length / tasks.length) * 100);
  return (
    <div style={{ 
      border: '1px solid #ccc', 
      width: '200px', 
      marginTop: '10px' 
      }}>
      <div style={{ 
        width: `${percentage}%`, 
        backgroundColor: 'green', 
        height: '10px' }}>
      </div>
      <small style={{ paddingLeft: '5px' }}>{percentage}% Selesai</small>
    </div>
  );
};

export default TaskProgress;