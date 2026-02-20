import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "../features/projectSlice";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

export default function Projects() {
  const dispatch = useDispatch();
  const { projects, loading } = useSelector((state) => state.projects);
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content">
          <h2 style={{ marginBottom: "15px" }}>Projects</h2>

          <input
            className="input"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading ? (
            <Loader />
          ) : (
            <div style={{ display: "grid", gap: "15px" }}>
              {filtered.map((project) => (
                <div key={project.id} className="card">
                  <h3>{project.title}</h3>
                  <p>{project.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
