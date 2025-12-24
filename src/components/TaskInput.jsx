import { useState, useContext } from "react";
import { TaskContext } from "../store/taskContext";

const TaskInput = () => {
  const [text, setText] = useState("");
  const { addTask } = useContext(TaskContext);

  const handleAddTask = () => {
    if (text.trim() === "") return; 

    addTask(text);
    setText("");
  };

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Enter a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleAddTask}  className="primary">Add Task</button>
     
    </div>
  );
};

export default TaskInput;
