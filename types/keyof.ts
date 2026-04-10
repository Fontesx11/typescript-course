type Programer = 'Trainee' | 'Junior' | 'Mid-Level' | 'Senior'

type Employee = {
  name:  string,
  position: Programer
}

type EmployeeKeys = keyof Employee

const jhon: Employee = {
  name: 'Jhon',
  position: "Junior"
}

jhon['name']

function getProperty<T, K extends keyof T>(arg: T, key: K): T[K]{
  console.log(arg[key])
  return arg[key]
}

getProperty(jhon, "name")

function getObjectKeys<T extends Record<string, any>>(arg: T): Array<keyof T>{
  return Object.keys(arg)
}

const test = getObjectKeys([])


