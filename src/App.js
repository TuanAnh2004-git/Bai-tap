import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskTabs from "./components/TaskTabs";
import TaskList from "./components/TaskList";
import Modal from "./components/Modal";
import EditTaskModal from "./components/EditTaskModal";
import "./App.css";

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("Tất cả");

  const [alertMessage, setAlertMessage] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const [editingTask, setEditingTask] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  const [showConfirm, setShowConfirm] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Load từ localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  // Lưu vào localStorage khi tasks thay đổi
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskName) => {
    const newTask = {
      id: Date.now(),
      name: taskName,
      status: "Chưa hoàn thành",
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTasks = (updater) => {
    setTasks((prev) => updater([...prev]));
  };

  const toggleTask = (id) =>
    updateTasks((ts) =>
      ts.map((t) =>
        t.id === id
          ? {
              ...t,
              status:
                t.status === "Hoàn thành" ? "Chưa hoàn thành" : "Hoàn thành",
            }
          : t
      )
    );

  const startEditTask = (id) => {
    const task = tasks.find((t) => t.id === id);
    setEditingTask(task);
    setShowEditModal(true);
  };

  const updateTask = (id, newName) => {
    updateTasks((ts) =>
      ts.map((t) => (t.id === id ? { ...t, name: newName } : t))
    );
    setShowEditModal(false);
    setEditingTask(null);
  };

  const startDeleteTask = (id) => {
    setTaskToDelete(id);
    setShowConfirm(true);
  };

  const confirmDeleteTask = () => {
    updateTasks((ts) => ts.filter((t) => t.id !== taskToDelete));
    setShowConfirm(false);
    setTaskToDelete(null);
  };

  const handleError = (message) => {
    setAlertMessage(message);
    setShowAlert(true);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Đã hoàn thành") return task.status === "Hoàn thành";
    if (filter === "Chưa hoàn thành") return task.status === "Chưa hoàn thành";
    return true;
  });

  return (
    <section className="vh-100 gradient-custom">
      <div className="container py-5 h-100">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col col-xl-10">
            <div className="card">
              <div className="card-body p-5">
                <TaskForm
                  tasks={tasks}
                  onAddTask={addTask}
                  onError={handleError}
                />
                <TaskTabs filter={filter} onChangeFilter={setFilter} />
                <TaskList
                  tasks={filteredTasks}
                  onToggle={toggleTask}
                  onEdit={startEditTask}
                  onDelete={startDeleteTask}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal cảnh báo */}
      <Modal
        show={showAlert}
        title="Cảnh báo"
        onClose={() => setShowAlert(false)}
        actions={
          <button className="btn btn-light" onClick={() => setShowAlert(false)}>
            Đóng
          </button>
        }
      >
        <p>{alertMessage}</p>
      </Modal>

      {/* Modal xác nhận xóa */}
      <Modal
        show={showConfirm}
        title="Xác nhận"
        onClose={() => setShowConfirm(false)}
        actions={
          <>
            <button
              className="btn btn-light"
              onClick={() => setShowConfirm(false)}
            >
              Hủy
            </button>
            <button className="btn btn-danger" onClick={confirmDeleteTask}>
              Xóa
            </button>
          </>
        }
      >
        <p>Bạn chắc chắn muốn xóa công việc này?</p>
      </Modal>

      {/* Modal sửa công việc */}
      <EditTaskModal
        show={showEditModal}
        task={editingTask}
        onClose={() => setShowEditModal(false)}
        onSave={updateTask}
        tasks={tasks}
        onError={handleError}
      />
    </section>
  );
};

export default App;
