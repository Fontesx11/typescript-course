import { Router, Response, Request } from "express";
import { resolveInjected } from "../../shared/Container";
import { EmployeeDataAccess } from "../employee/employeeDataAccess";


const reportsRouter = Router();

const employeeDataAccess = resolveInjected<EmployeeDataAccess>('EmployeeDataAccess')

reportsRouter.get('/salaries', async (req: Request, res: Response) =>{
    const allEmp = await employeeDataAccess.getAllemployees();

    const allSalaries = allEmp.map((emp)=>({
        [emp.name]: emp.salary
    }))
    res.json(allSalaries)
})



export default reportsRouter;