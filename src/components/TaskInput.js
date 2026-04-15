import { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const TaskInput = () => {
  const [title, setTitle] = useState("");
  const { addTask } = useContext(TaskContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return; 
    
    addTask(title);
    setTitle(""); 
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        value={title} 
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Masukkan tugas baru..."
        style={{
          padding: "5px",
          width: "30%",
          borderRadius: "4px",
          border: "1px solid #ccc"
        }}
      />
      <button 
        type="submit"
        style={{ padding: "5px", marginLeft: "5px", cursor: "pointer" }}
      >
        Tambah
      </button>
    </form>
  );
};

export default TaskInput;