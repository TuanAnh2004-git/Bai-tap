import React from "react";

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  return (
    <li
      className="list-group-item d-flex align-items-center justify-content-between border-0 mb-2 rounded"
      style={{ backgroundColor: "#f4f6f7" }}
    >
      <div>
        <input
          className="form-check-input me-2"
          type="checkbox"
          checked={task.status === "Hoàn thành"}
          onChange={() => onToggle(task.id)}
        />
        {task.status === "Hoàn thành" ? (
          <s>{task.name}</s>
        ) : (
          <span>{task.name}</span>
        )}
      </div>
      <div className="d-flex gap-3">
        <i
          className="fas fa-pen-to-square text-warning"
          role="button"
          onClick={() => onEdit(task.id)}
        ></i>
        <i
          className="far fa-trash-can text-danger"
          style={{ cursor: "pointer" }}
          onClick={() => onDelete(task.id)}
        ></i>
      </div>
    </li>
  );
};

export default TaskItem;
