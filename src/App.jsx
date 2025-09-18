import { useState } from "react";
import Form from "./components/Form";
import Tasks from "./components/Tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskId, setTaskId] = useState(1);
  const completedTasks = tasks.filter((task) => task.completed === true);
  const inCompleteTasks = tasks.filter((task) => task.completed === false);

  const handleForm = (formData) => {
    const taskName = formData.get("task-name").trim();
    const taskDescription = formData.get("task-description").trim();

    if (!taskName || !taskDescription) return alert("Add a proper task first");

    const newTask = {
      task_id: taskId,
      task_name: taskName,
      task_description: taskDescription,
      completed: false,
    };

    setTasks((prevTask) => [...prevTask, newTask]);
    setTaskId(taskId + 1);
  };

  return (
    <div className="max-w-xl mx-auto p-4 bg-[#1253AA] min-h-dvh rounded-xl">
      <Form handleForm={handleForm}></Form>

      {/* Incomplete Tasks */}
      {inCompleteTasks.length > 0 && (
        <Tasks
          tasks={inCompleteTasks}
          setTasks={setTasks}
          heading="Incomplete Tasks"
        ></Tasks>
      )}

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <Tasks
          tasks={completedTasks}
          setTasks={setTasks}
          heading="Completed Tasks"
        ></Tasks>
      )}
    </div>
  );
}

export default App;
