import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:9999";

function useEmployees() {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [workons, setWorkons] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all(
      ["departments", "employees", "projects", "workons"].map((r) => axios.get(`${API}/${r}`))
    )
      .then(([d, e, p, w]) => {
        setDepartments(d.data);
        setEmployees(e.data);
        setProjects(p.data);
        setWorkons(w.data);
      })
      .catch(() => setError("Cannot load data. Is json-server running (npm run server)?"));
  }, []);

  const deleteEmployee = (id) =>
    axios
      .delete(`${API}/employees/${id}`)
      .then(() => setEmployees((prev) => prev.filter((e) => e.id !== id)))
      .catch(() => setError("Delete failed."));

  const nextId = () =>
    String(Math.max(0, ...employees.map((e) => Number(e.id)).filter(Number.isInteger)) + 1);

  const createEmployee = (employee) =>
    axios.post(`${API}/employees`, { id: nextId(), ...employee }).then((res) => {
      setEmployees((prev) => [...prev, res.data]);
      return res.data;
    });

  const updateEmployee = (id, changes) =>
    axios.patch(`${API}/employees/${id}`, changes).then((res) => {
      setEmployees((prev) => prev.map((e) => (e.id === id ? res.data : e)));
      return res.data;
    });

  return {
    departments,
    employees,
    projects,
    workons,
    error,
    deleteEmployee,
    createEmployee,
    updateEmployee,
  };
}

export default useEmployees;
