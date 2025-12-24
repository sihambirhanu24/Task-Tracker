import { useContext } from "react";
import { TaskContext } from "../store/taskContext";
import Header from "../components/Header";

const Stats = () => {
  const { tasks } = useContext(TaskContext);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const remainingTasks = totalTasks - completedTasks;

  return (
    <div className="app">
      <Header />

      <div className="stats">
        <div className="stat-box">
          <h3>Total Tasks</h3>
          <p>{totalTasks}</p>
        </div>

        <div className="stat-box">
          <h3>Completed Tasks</h3>
          <p>{completedTasks}</p>
        </div>

        <div className="stat-box">
          <h3>Remaining Tasks</h3>
          <p>{remainingTasks}</p>
        </div>
      </div>
    </div>
  );
};

export default Stats;
