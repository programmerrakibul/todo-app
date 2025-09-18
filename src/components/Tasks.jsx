import Task from "./Task";

export default function Tasks({ tasks, setTasks, heading }) {
  const handleCheck = (id) => {
    setTasks((prevTask) =>
      prevTask.map((task) => {
        return task.task_id === id
          ? { ...task, completed: !task.completed }
          : task;
      })
    );
  };

  return (
    <div className="mt-5">
      <h3 className="text-xl font-semibold text-white">{heading}</h3>
      <ul className="space-y-3.5 mt-3">
        {tasks.map((task) => (
          <Task key={task.task_id} task={task} handleCheck={handleCheck} />
        ))}
      </ul>
    </div>
  );
}
