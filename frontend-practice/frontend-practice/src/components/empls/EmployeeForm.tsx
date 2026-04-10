import { useState, type FormEvent } from "react"
import { type Employee } from "../../models/Employee.model"

type Position = Employee['position']

interface EmployeeFormProps {
    onEmplAdd: (empl: Employee) => void
}

const POSITIONS: Position[] = ['Engineer', 'Manager', 'HR']

export function EmployeeForm({ onEmplAdd }: EmployeeFormProps) {
    const [name, setName] = useState('')
    const [position, setPosition] = useState<Position>('Engineer')
    const [salary, setSalary] = useState('')

    function handleSubmit(e: FormEvent) {
        e.preventDefault()
        if (!name || !salary) return
        onEmplAdd({ name, position, salary: Number(salary) })
        setName('')
        setPosition('Engineer')
        setSalary('')
    }

    return (
        <form onSubmit={handleSubmit} style={styles.form}>
            <input
                style={styles.input}
                placeholder="Name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
            />
            <select
                style={styles.input}
                value={position}
                onChange={e => setPosition(e.target.value as Position)}
            >
                {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <input
                style={styles.input}
                placeholder="Salary"
                type="number"
                min={0}
                value={salary}
                onChange={e => setSalary(e.target.value)}
                required
            />
            <button type="submit" style={styles.btn}>Add Employee</button>
        </form>
    )
}

const styles: Record<string, React.CSSProperties> = {
    form: {
        display: 'flex',
        gap: 10,
        marginBottom: 24,
        flexWrap: 'wrap',
    },
    input: {
        padding: '8px 12px',
        borderRadius: 6,
        border: '1px solid var(--border)',
        background: 'var(--bg)',
        color: 'var(--text-h)',
        fontSize: 15,
        outline: 'none',
    },
    btn: {
        padding: '8px 20px',
        borderRadius: 6,
        border: 'none',
        background: 'var(--accent)',
        color: '#fff',
        fontSize: 15,
        cursor: 'pointer',
        fontWeight: 500,
    },
}
