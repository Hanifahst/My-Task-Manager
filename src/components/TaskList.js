import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskList = () => {
  const { tasks, toggleTask, deleteTask } = useContext(TaskContext);

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tasks.map((task) => (
        <li
          key={task.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px",
            borderBottom: "1px solid #eee",
          }}
        >
          <span 
            style={{ 
              flex: 1, 
              textDecoration: task.completed ? "line-through" : "none",
              color: task.completed ? "#888" : "#000"
            }}
          >
            {task.title}
          </span>

          <div style={{ display: "flex", gap: "10px" }}>
            <button 
              onClick={() => toggleTask(task.id)}
              style={{ 
                backgroundColor: task.completed ? "#ccc" : "#4CAF50", 
                color: "white", 
                border: "none", 
                padding: "5px 10px", 
                cursor: "pointer",
                borderRadius: "4px"
              }}
            >
              {task.completed ? "Batal" : "Selesai"}
            </button>
            
            <button 
              onClick={() => deleteTask(task.id)}
              style={{ 
                backgroundColor: "#f44336", 
                color: "white", 
                border: "none", 
                padding: "5px 10px", 
                cursor: "pointer",
                borderRadius: "4px"
              }}
            >
              Hapus
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;