import checkMarkIcon from "../assets/check-circle.png";

export default function Task({ task, handleCheck }) {
  return (
    <li className="bg-white py-3 px-6 rounded-md flex items-center gap-5">
      {!task.completed && (
        <input
          onChange={() => handleCheck(task.task_id)}
          checked={task.completed}
          type="checkbox"
          className="checkbox checkbox-sm checkbox-success"
        />
      )}
      <div className="space-y-0.5 max-w-full">
        <strong
          className={`block ${
            task.completed ? "line-through text-gray-500" : ""
          }`}
        >
          {task.task_name}
        </strong>
        <span className={task.completed ? "line-through text-gray-500" : ""}>
          {task.task_description}
        </span>
      </div>
      {task.completed && (
        <div className="badge badge-success ml-auto">
          <img src={checkMarkIcon} alt="" className="max-w-4" />
          Completed
        </div>
      )}
    </li>
  );
}
