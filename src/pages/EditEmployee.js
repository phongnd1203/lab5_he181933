import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, Form, Button, Alert, Row, Col } from "react-bootstrap";
import useEmployees from "../hooks/useEmployees";

function EditEmployee() {
  const { id } = useParams();
  const { departments, employees, error, updateEmployee } = useEmployees();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [validated, setValidated] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const employee = employees.find((e) => e.id === id);

  useEffect(() => {
    if (employee && !form) {
      setForm({
        firstName: employee.empName.firstName,
        lastName: employee.empName.lastName,
        salary: String(employee.empSalary),
        gender: employee.empGender,
        birthdate: employee.empBirthdate,
        depId: String(employee.depId),
      });
    }
  }, [employee, form]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setValidated(true);
    if (!e.currentTarget.checkValidity()) return;

    updateEmployee(id, {
      empName: { firstName: form.firstName.trim(), lastName: form.lastName.trim() },
      empSalary: Number(form.salary),
      empGender: form.gender,
      empBirthdate: form.birthdate,
      depId: Number(form.depId),
    })
      .then(() => navigate("/"))
      .catch(() => setSubmitError("Update failed. Is json-server running (npm run server)?"));
  };

  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: "calc(100vh - 120px)" }}>
    <Card className="w-100" style={{ maxWidth: 640 }}>
      <Card.Header as="h4">Edit Employee</Card.Header>
      <Card.Body>
        {(error || submitError) && <Alert variant="danger">{error || submitError}</Alert>}
        {!form ? (
          !error && (employees.length ? <Alert variant="warning">Employee not found.</Alert> : <div>Loading...</div>)
        ) : (
          <Form noValidate validated={validated} onSubmit={submit}>
            <Form.Group className="mb-3" controlId="firstName">
              <Form.Label>First name</Form.Label>
              <Form.Control name="firstName" value={form.firstName} onChange={change} required pattern=".*\S.*" />
              <Form.Control.Feedback type="invalid">First name is required.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3" controlId="lastName">
              <Form.Label>Last name</Form.Label>
              <Form.Control name="lastName" value={form.lastName} onChange={change} required pattern=".*\S.*" />
              <Form.Control.Feedback type="invalid">Last name is required.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3" controlId="salary">
              <Form.Label>Salary (VND)</Form.Label>
              <Form.Control type="number" name="salary" value={form.salary} onChange={change} required min={1} />
              <Form.Control.Feedback type="invalid">Salary must be greater than 0.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3" controlId="depId">
              <Form.Label>Department</Form.Label>
              <Form.Select name="depId" value={form.depId} onChange={change} required>
                <option value="">-- Select department --</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>{d.depName}</option>
                ))}
              </Form.Select>
              <Form.Control.Feedback type="invalid">Department is required.</Form.Control.Feedback>
            </Form.Group>
            <Row>
              <Form.Group as={Col} className="mb-3" controlId="gender">
                <Form.Label>Gender</Form.Label>
                <Form.Select name="gender" value={form.gender} onChange={change} required>
                  <option value="">-- Select gender --</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">Gender is required.</Form.Control.Feedback>
              </Form.Group>
              <Form.Group as={Col} className="mb-3" controlId="birthdate">
                <Form.Label>Birthdate</Form.Label>
                <Form.Control
                  type="date"
                  name="birthdate"
                  value={form.birthdate}
                  onChange={change}
                  required
                  max={new Date().toISOString().slice(0, 10)}
                />
                <Form.Control.Feedback type="invalid">Enter a birthdate that is not in the future.</Form.Control.Feedback>
              </Form.Group>
            </Row>

            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={() => navigate("/")}>Cancel</Button>
              <Button type="submit">Save</Button>
            </div>
          </Form>
        )}
      </Card.Body>
    </Card>
    </div>
  );
}

export default EditEmployee;
