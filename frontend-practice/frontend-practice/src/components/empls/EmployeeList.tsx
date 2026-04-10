import { type Employee } from "../../models/Employee.model";

interface EmployeesListProps {
  employees: Employee[]
}

export function EmployeesList(props: EmployeesListProps) {

  const renderedEmployees = props.employees.map((empl) => {
    return (
      <tr key={empl.name} style={styles.row}>
        <td style={styles.td}>{empl.name}</td>
        <td style={styles.td}>${empl.salary.toLocaleString()}</td>
      </tr>
    )
  })

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>Name</th>
          <th style={styles.th}>Salary</th>
        </tr>
      </thead>
      <tbody>{renderedEmployees}</tbody>
    </table>
  );
}

const styles: Record<string, React.CSSProperties> = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
  },
  th: {
    padding: '10px 14px',
    borderBottom: '2px solid var(--border)',
    color: 'var(--text)',
    fontSize: 13,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  td: {
    padding: '12px 14px',
    borderBottom: '1px solid var(--border)',
    fontSize: 15,
    color: 'var(--text-h)',
  },
  row: {
    transition: 'background 0.15s',
  },
}
