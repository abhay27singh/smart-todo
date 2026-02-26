import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, updateStatus, deleteTask } from "./features/todo/todoSlice";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  const total = todos.length;
  const pending = todos.filter((t) => t.status === "pending").length;
  const inProgress = todos.filter((t) => t.status === "in-progress").length;
  const completed = todos.filter((t) => t.status === "completed").length;

  const handleAdd = () => {
    if (text.trim() === "") return;
    dispatch(addTask(text));
    setText("");
  };

  return (
    <div className="container">

      {/* Header */}
      <h1>Todo List</h1>
      <p className="subtitle">
        FS_Assessment 2 - Smart Todo App
      </p>

      {/* Summary Cards */}
      <div className="cards">
        <div className="card">
          <div className="card-title">Total</div>
          <div className="card-value">{total}</div>
        </div>

        <div className="card">
          <div className="card-title">Pending</div>
          <div className="card-value">{pending}</div>
        </div>

        <div className="card">
          <div className="card-title">In Progress</div>
          <div className="card-value">{inProgress}</div>
        </div>

        <div className="card">
          <div className="card-title">Completed</div>
          <div className="card-value">{completed}</div>
        </div>
      </div>

      {/* Add Task Section */}
      <div className="section-box">
        <h3>Add New Task</h3>
        <div className="add-task-row">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter task title"
          />
          <button onClick={handleAdd}>Add Task</button>
        </div>
      </div>

      {/* Tasks Section */}
      <div className="section-box">
        <h3>Tasks</h3>

        {todos.length === 0 ? (
          <p>No tasks yet. Add your first task to get started.</p>
        ) : (
          todos.map((task) => (
            <div key={task.id} className="task-item">

              {/* Left Side */}
              <div>
                <div style={{ fontWeight: "600", color: "#111827" }}>
                  {task.text}
                </div>
                <div style={{ fontSize: "14px", color: "#6b7280" }}>
                  Status: {task.status}
                </div>
              </div>

              {/* Right Side */}
              <div style={{ display: "flex", gap: "10px" }}>

                {/* Status Dropdown */}
                <select
                  value={task.status}
                  onChange={(e) =>
                    dispatch(
                      updateStatus({
                        id: task.id,
                        status: e.target.value,
                      })
                    )
                  }
                  style={{
                    padding: "6px 10px",
                    borderRadius: "6px",
                    border: "1px solid #d1d5db",
                  }}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>

                {/* Delete Button */}
                <button
                  onClick={() => dispatch(deleteTask(task.id))}
                  style={{
                    background: "#111827",
                    color: "#fff",
                    border: "none",
                    padding: "6px 14px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>

              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default App;