import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const ClearButton = () => {
  const { clearAll } = useContext(TaskContext);
  return <button style={{ 
    backgroundColor: 'red', 
    color: 'white', 
    border: 'none', 
    padding: '5px 10px', 
    cursor: 'pointer'}} 
      onClick={ clearAll }>Hapus TaskList (All) </button>;
};

export default ClearButton;