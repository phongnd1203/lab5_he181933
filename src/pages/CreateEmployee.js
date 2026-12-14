import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Form, Button, Alert } from "react-bootstrap";
import useEmployees from "../hooks/useEmployees";

const empty = {
  firstName: "",
  lastName: "",
  salary: "",
  gender: "",
  birthdate: "",
  depId: "",
};

function CreateEmployee() {
  const { departments, error, createEmployee } = useEmployees();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [validated, setValidated] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setValidated(true);
    if (!e.currentTarget.checkValidity()) return;

    createEmployee({
      empName: { firstName: form.firstName.trim(), lastName: form.lastName.trim() },
      empSalary: Number(form.salary),
      empGender: form.gender,
      empBirthdate: form.birthdate,
      depId: Number(form.depId),
      supervisorId: null,
      dependents: [],
    })
      .then(() => navigate("/"))
      .catch(() => setSubmitError("Create failed. Is json-server running (npm run server)?"));
  };

  return (
    <Card className="w-100" style={{ maxWidth: 640 }}>
      <Card.Header as="h4">Create Employee</Card.Header>
      <Card.Body>
        {(error || submitError) && <Alert variant="danger">{error || submitError}</Alert>}
        <Form noValidate validated={validated} onSubmit={submit}>
            <Form.Group className="mb-3" controlId="lastName">
              <Form.Label>Last name</Form.Label>
              <Form.Control name="lastName" value={form.lastName} onChange={change} required pattern=".*\S.*" />
              <Form.Control.Feedback type="invalid">Last name is required.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3" controlId="firstName">
              <Form.Label>First name</Form.Label>
              <Form.Control name="firstName" value={form.firstName} onChange={change} required pattern=".*\S.*" />
              <Form.Control.Feedback type="invalid">First name is required.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3" controlId="salary">
              <Form.Label>Salary (VND)</Form.Label>
              <Form.Control type="number" name="salary" value={form.salary} onChange={change} required min={1} />
              <Form.Control.Feedback type="invalid">Salary must be greater than 0.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3" controlId="birthdate">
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

          <Form.Group className="mb-3" controlId="gender">
            <Form.Label>Gender</Form.Label>
            <Form.Select name="gender" value={form.gender} onChange={change} required>
              <option value="">-- Select gender --</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">Gender is required.</Form.Control.Feedback>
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

          <div className="d-flex gap-2">
            <Button type="submit" className="flex-fill">Save</Button>
            <Button variant="secondary" className="flex-fill" onClick={() => navigate("/")}>Cancel</Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default CreateEmployee;
