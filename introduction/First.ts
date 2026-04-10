type WithName = {
  name: string;
}

function printName(data: WithName){    
  console.log(data.name)
}

printName({name: 'ALoha'})

