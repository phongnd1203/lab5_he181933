import { Table } from "react-bootstrap";
import EmployeeDataRow from "./EmplyeeDataRow";

function EmployeeDataTable({
  employees,
  departments,
  projects,
  workons,
  onDelete,
}) {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>ID</th>
          <th>Full Name</th>
          <th>Salary</th>
          <th>Department</th>
          <th>Dependents</th>
          <th>
            Participated Projects
            <br />
            (Working hours)
          </th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.length === 0 ? (
          <tr>
            <td colSpan={7} className="text-center">
              No employees found
            </td>
          </tr>
        ) : (
          employees.map((e) => (
            <EmployeeDataRow
              key={e.id}
              employee={e}
              department={departments.find((d) => d.id === String(e.depId))}
              works={workons
                .filter((w) => String(w.empId) === e.id)
                .map((w) => ({
                  ...w,
                  project: projects.find((p) => p.id === String(w.proId)),
                }))}
              onDelete={onDelete}
            />
          ))
        )}
      </tbody>
    </Table>
  );
}

export default EmployeeDataTable;
