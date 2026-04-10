"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let id_count = 1;
let employee_array = [];
function createEmployee({ name, position, salary }) {
    const employee = {
        id: id_count + Math.floor(Math.random() * 10),
        name: name,
        position: position,
        salary: salary,
    };
    employee_array.push(employee);
    id_count++;
    return employee;
}
function sendEmail(employees) {
    employees.forEach((emp) => {
        console.log(`The Employee with the id ${emp.id} has received an email.`);
    });
}
console.log(createEmployee({ name: 'Douglas', position: "Manager", salary: 19000 }));
console.log(createEmployee({ name: 'Salvio', position: "Trainee", salary: 19000 }));
console.log(createEmployee({ name: 'Rafaela', position: "Manager", salary: 190 }));
sendEmail(employee_array);
//# sourceMappingURL=Empoye.js.map