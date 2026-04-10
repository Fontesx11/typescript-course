type Position = 'Manager' | 'Trainee'

type Employee  = {
  id?: number,
  name: string;
  salary: number;
  position: Position;
}

let id_count = 1

let employee_array: Array<Employee> = []

function createEmployee({name, position, salary}: Employee){
  const employee = {
    id: id_count + Math.floor(Math.random() * 10),
    name: name,
    position: position,
    salary: salary,
  }
  
  employee_array.push(employee)

  id_count++;

  return employee;
}

function sendEmail(employees: Employee[]){

  employees.forEach((emp)=>{
    console.log(`The Employee with the id ${emp.id} has received an email.`)
  })
}



console.log(createEmployee({name: 'Douglas', position: "Manager", salary:19000}))

console.log(createEmployee({name: 'Salvio', position: "Trainee", salary:19000}))

console.log(createEmployee({name: 'Rafaela', position: "Manager", salary:190}))

sendEmail(employee_array);

