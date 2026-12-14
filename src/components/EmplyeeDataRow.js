import { Badge, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function EmployeeDataRow({ employee, department, works, onDelete }) {
  const fullName = `${employee.empName.lastName} ${employee.empName.firstName}`;

  return (
    <tr>
      <td>{employee.id}</td>
      <td>{fullName}</td>
      <td>{employee.empSalary.toLocaleString("vi-VN")}</td>
      <td>{department?.depName}</td>
      <td>
        <Badge pill bg="secondary">{employee.dependents.length}</Badge>
      </td>
      <td>
        {works.length === 0 ? (
          "Has not participated"
        ) : (
          <ul className="list-unstyled mb-0">
            {works.map((w) => (
              <li key={w.id}>{w.project?.proName} ({w.workHours}h)</li>
            ))}
          </ul>
        )}
      </td>
      <td className="text-nowrap">
        <Button as={Link} to={`/employees/${employee.id}`} size="sm" variant="info" className="me-2">
          Details
        </Button>
        <Button as={Link} to={`/employees/edit/${employee.id}`} size="sm" variant="warning" className="me-2">
          Edit
        </Button>
        <Button
          size="sm"
          variant="danger"
          onClick={() => window.confirm(`Delete ${fullName}?`) && onDelete(employee.id)}
        >
          Delete
        </Button>
      </td>
    </tr>
  );
}

export default EmployeeDataRow;
