import React from "react";

type Task = {
  id: number;
  name: string;
};

const getTasks = (): Task[] => {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
};

const saveTasks = (tasks: Task[]) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

export const Exersice09 = () => {
  const [tasks, setTasks] = React.useState<Task[]>(getTasks());
  const [input, setInput] = React.useState("");
  const [editId, setEditId] = React.useState<number | null>(null);
  const [showModal, setShowModal] = React.useState(false);
  const [deleteId, setDeleteId] = React.useState<number | null>(null);

  React.useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const handleAdd = () => {
    if (!input.trim()) return;
    if (editId !== null) {
      setTasks(tasks.map((t) => (t.id === editId ? { ...t, name: input } : t)));
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), name: input }]);
    }
    setInput("");
  };

  const handleEdit = (id: number) => {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      setInput(task.name);
      setEditId(id);
    }
  };

  const handleDelete = (id: number) => {
    setShowModal(true);
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId !== null) {
      setTasks(tasks.filter((t) => t.id !== deleteId));
      setShowModal(false);
      setDeleteId(null);
    }
  };

  const cancelDelete = () => {
    setShowModal(false);
    setDeleteId(null);
  };

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", padding: 20 }}>
      <h3>Danh sách công việc</h3>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nhập tên công việc"
        style={{ width: "70%", marginRight: 8 }}
      />
      <button onClick={handleAdd}>{editId !== null ? "Sửa" : "Thêm"}</button>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{ display: "flex", alignItems: "center", margin: "8px 0" }}
          >
            <span style={{ flex: 1 }}>{task.name}</span>
            <button
              onClick={() => handleEdit(task.id)}
              style={{ marginRight: 8 }}
            >
              ✏️
            </button>
            <button onClick={() => handleDelete(task.id)}>🗑️</button>
          </li>
        ))}
      </ul>
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: 8,
              minWidth: 300,
            }}
          >
            <h4>Xác nhận</h4>
            <p>Bạn có chắc muốn xóa công việc này?</p>
            <button onClick={confirmDelete} style={{ marginRight: 8 }}>
              Đồng ý
            </button>
            <button onClick={cancelDelete}>Hủy</button>
          </div>
        </div>
      )}
    </div>
  );
};
