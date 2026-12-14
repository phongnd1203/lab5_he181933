import { useSearchParams } from "react-router-dom";
import { Row, Col, Form, Card, Button } from "react-bootstrap";
import EmployeeDataTable from "../components/EmployeeDataTable";
import useEmployees from "../hooks/useEmployees";

function Home() {
  const { departments, employees, projects, workons, error, deleteEmployee } = useEmployees();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedDeps = searchParams.getAll("dep");
  const search = searchParams.get("name") || "";

  const toggleDep = (id) => {
    const next = new URLSearchParams(searchParams);
    next.delete("dep");
    const deps = selectedDeps.includes(id)
      ? selectedDeps.filter((x) => x !== id)
      : [...selectedDeps, id];
    deps.forEach((d) => next.append("dep", d));
    setSearchParams(next);
  };

  const changeSearch = (value) => {
    const next = new URLSearchParams(searchParams);
    value ? next.set("name", value) : next.delete("name");
    setSearchParams(next, { replace: true });
  };

  const keyword = search.trim().toLowerCase();
  const filtered = employees.filter(
    (e) =>
      (selectedDeps.length === 0 || selectedDeps.includes(String(e.depId))) &&
      `${e.empName.lastName} ${e.empName.firstName}`
        .toLowerCase()
        .includes(keyword),
  ).sort((a, b) => b.empSalary - a.empSalary);

  return (
    <Row>
      <Col md={3}>
        <Card>
          <Card.Header>Departments filter</Card.Header>
          <Card.Body>
            {departments.map((d) => (
              <Form.Check
                key={d.id}
                id={`dep-${d.id}`}
                type="checkbox"
                label={d.depName}
                checked={selectedDeps.includes(d.id)}
                onChange={() => toggleDep(d.id)}
              />
            ))}
            {selectedDeps.length > 0 && (
              <Button
                size="sm"
                variant="outline-secondary"
                className="mt-3 w-100"
                onClick={() => {
                  const next = new URLSearchParams(searchParams);
                  next.delete("dep");
                  setSearchParams(next);
                }}
              >
                Reset
              </Button>
            )}
          </Card.Body>
        </Card>
      </Col>
      <Col md={9}>
        <h1>Employee Directory</h1>
        <Form.Control
          className="my-3"
          placeholder="Search by name..."
          aria-label="Search by name"
          value={search}
          onChange={(e) => changeSearch(e.target.value)}
        />
        {error && <div className="text-danger mb-2">{error}</div>}
        <EmployeeDataTable
          employees={filtered}
          departments={departments}
          projects={projects}
          workons={workons}
          onDelete={deleteEmployee}
        />
      </Col>
    </Row>
  );
}

export default Home;
