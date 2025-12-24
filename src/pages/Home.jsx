import Header from "../components/Header";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";

const Home = () => {
  return (
    <div className="app">
      <Header />
      <TaskInput />
      <TaskList />
    </div>
  );
};

export default Home;
