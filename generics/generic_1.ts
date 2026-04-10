

// function toArray(arg: any){
//   return [arg]
// }

// const myName = toArray('Diogo')

function toArray<T>(arg: T): [T]{

  return [arg]
}

const myName = toArray('Fabio')
