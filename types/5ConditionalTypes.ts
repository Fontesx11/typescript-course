type Employee = {
    name: string,
    salary: number
}

type Intern = {
    name: string,
    tasks: string[]
}

function hasBigSalary(empl: Employee) {
    return empl.salary > 50000
}

const john: Employee = {
    name: 'John',
    salary: 60000
}


const bonus = hasBigSalary(john) ? 2000 : 3000;

type SalaryOf<T> = T extends {salary: number} ? T['salary'] : never

let someSalary: SalaryOf<Intern>

let DarwilSalary: SalaryOf<Employee>








