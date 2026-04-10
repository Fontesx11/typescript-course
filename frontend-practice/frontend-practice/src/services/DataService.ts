import { type Employee } from "../models/Employee.model"

const BASE = 'http://localhost:3000/employee'

export async function getEmployees(): Promise<Employee[]> {
    const res = await fetch(BASE)
    const data: Employee[] = await res.json()
    return data.map(e => ({ ...e, employedAt: new Date(e.employedAt!) }))
}

export async function createEmployee(empl: Employee): Promise<Employee> {
    const res = await fetch(BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(empl)
    })
    if (!res.ok) throw new Error('Failed to create employee')
    const { id } = await res.json()
    return { ...empl, id }
}
