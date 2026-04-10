import { useState, useEffect } from "react"
import { type Employee } from "../../models/Employee.model"
import { EmployeesList } from "./EmployeeList"
import { EmployeeForm } from "./EmployeeForm"
import { getEmployees, createEmployee } from "../../services/DataService"


export function Employees() {
    const [employees, setEmployees] = useState<Employee[]>([])
    const [errorMessage, setErrorMessage] = useState('')

    useEffect(() => {
        getEmployees().then(setEmployees)
    }, [])

    async function onEmployeeAdd(empl: Employee) {
        try {
            setErrorMessage('')
            const created = await createEmployee(empl)
            setEmployees(prev => [...prev, created])
        } catch {
            setErrorMessage('Failed to add employee. Is the backend running?')
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={{ margin: 0 }}>Employees</h1>
            </div>
            <EmployeeForm onEmplAdd={onEmployeeAdd} />
            {errorMessage && <p style={styles.error}>{errorMessage}</p>}
            <EmployeesList employees={employees} />
        </div>
    )
}

const styles: Record<string, React.CSSProperties> = {
    container: {
        padding: '32px',
        textAlign: 'left',
    },
    header: {
        marginBottom: 24,
    },
    error: {
        color: '#ef4444',
        marginBottom: 16,
    },
}
