import { DataBase } from "../../data/database";
import { Employee } from "./empolyee.model";

export class EmployeeDataAccess {
    private EmployeesDataBase = new DataBase<Employee>();

    public async addEmployee(emp: Employee){
        emp.employedAt = new Date();
        const id = await this.EmployeesDataBase.insert(emp);
        return id;
    }

    public async getEmployeeById(id: string){
        const employee = await this.EmployeesDataBase.getBy('id', id)
        return employee;
    }

    public async getAllemployees(){
        return await this.EmployeesDataBase.getAllElements();
    }
}