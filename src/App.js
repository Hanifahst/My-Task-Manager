import React from "react";
import { TaskProvider } from "./context/TaskContext";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import TaskStats from "./components/TaskStats";
import ClearButton from "./components/ClearButton";
import TaskProgress from "./components/TaskProgress";

function App() {
  return (
    <TaskProvider>
      <div style={{ paddingLeft: '15px', fontFamily: 'Times New Roman' }}>
        <h1>My Task Manager</h1>
        <TaskStats />
        <TaskProgress />
        <hr />
        <TaskInput />
        <TaskList />
        <ClearButton />
      </div>
    </TaskProvider>
  );
}

export default App;