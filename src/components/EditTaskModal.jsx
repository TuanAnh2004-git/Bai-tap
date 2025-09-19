import React, { useState, useEffect } from "react";
import { validateTaskName } from "../utils/taskValidation";

const EditTaskModal = ({ show, task, onClose, onSave, tasks, onError }) => {
  const [taskName, setTaskName] = useState("");

  useEffect(() => {
    if (task) setTaskName(task.name);
  }, [task]);

  if (!show) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateTaskName(taskName, tasks, task?.id);
    if (error) {
      onError(error);
      return;
    }
    onSave(task.id, taskName);
  };

  return (
    <div className="overlay">
      <div className="modal-custom">
        <div className="modal-header-custom d-flex justify-content-between">
          <h5>Sửa công việc</h5>
          <i className="fas fa-xmark" onClick={onClose}></i>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body-custom">
            <input
              type="text"
              className="form-control"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
            />
          </div>
          <div className="modal-footer-footer">
            <button type="button" className="btn btn-light" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="btn btn-primary">
              Lưu
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;
