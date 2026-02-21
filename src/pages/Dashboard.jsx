import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "../features/projectSlice";
import { fetchTasks } from "../features/taskSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { projects } = useSelector((state) => state.projects);
  const { tasks } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
  }, [dispatch]);

  const completed = tasks.filter(t => t.completed).length;

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content">
          <div className="card-grid">
            <div className="card">
              <h3>AL Total Projects</h3>
              <p>{projects.length}</p>
            </div>
            <div className="card">
              <h3>ALL Total Tasks</h3>
              <p>{tasks.length}</p>
            </div>
            <div className="card">
              <h3>ALL Completed Tasks</h3>
              <p>{completed}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
