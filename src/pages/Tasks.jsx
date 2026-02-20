import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks } from "../features/taskSlice";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

export default function Tasks() {
  const dispatch = useDispatch();
  const { tasks, loading } = useSelector((state) => state.tasks);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content">
          <h2 style={{ marginBottom: "15px" }}>Tasks</h2>

          <div style={{ marginBottom: "15px" }}>
            <button className="button primary" onClick={() => setFilter("all")}>All</button>
            <button className="button success" onClick={() => setFilter("completed")}>Completed</button>
            <button className="button danger" onClick={() => setFilter("pending")}>Pending</button>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <div style={{ display: "grid", gap: "10px" }}>
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  style={{
                    background: task.completed ? "#dcfce7" : "#fee2e2",
                    padding: "10px",
                    borderRadius: "5px",
                  }}
                >
                  {task.title}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



