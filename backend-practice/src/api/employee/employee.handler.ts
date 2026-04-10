

import { Response, Request, NextFunction } from "express";
import { Employee } from "./empolyee.model";
import { EmployeeDataAccess } from "./employeeDataAccess";
import { injectDependency } from "../../shared/Container";

const dataAccess = new EmployeeDataAccess();
injectDependency('EmployeeDataAccess', dataAccess)

export async function getAll(req: Request, res: Response<Employee[]>, next: NextFunction) {
    try {
        const Allemployees: Employee[] = await dataAccess.getAllemployees();

        res.json(Allemployees)
    } catch (error) {
        next(error)
    }
}

export async function getById(req: Request<{id: string}>, res: Response<Employee | string>, next: NextFunction) {
    try {
        const id = req.params.id
        const employee = await dataAccess.getEmployeeById(id)
        if(employee){
            res.status(200).send(employee)
        } else {
            res.status(404).send(`Employee with id ${id} not found`)
        }
    } catch (error) {
        next(error)
    }
}

type ObjectWithId = {
    id: string
}

export async function addEmployee(req: Request<{}, ObjectWithId, Employee>, res: Response<ObjectWithId>, next: NextFunction) {
    try {
        const employee_id = await dataAccess.addEmployee(req.body);
        return res.json({id: employee_id});
    } catch (error) {
        next(error)
    }
}

