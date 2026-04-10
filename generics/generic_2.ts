

type Employee = {
  name: string,
  role: string
}

async function getEmployees<T>(url: string): Promise<T[]>{
  const result = (await fetch(url)).json();
  return result;
}

async function wrapper(){
  const Employees = getEmployees<Employee>('imaginaumaurlai.com');
  return Employees;
}