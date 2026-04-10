type ObjectTeam = {
  team: string
}

type Programmer = ObjectTeam & {
  name: string,
  language: string
}

function updateTeam<T extends ObjectTeam>(arg: T, newTeam: string){
   arg.team = newTeam
   return arg;
}

let emp: Programmer = {
  language: 'C#',
  name: 'Jhon Nolan',
  team: 'Security'
}

updateTeam(emp, 'Devops');




