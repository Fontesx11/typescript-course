
function printArray(arg: string[]){
  arg.forEach((e, i) =>{
    console.log(`item ${e} at ${i} index`)
  })
}

printArray(['a', 'b', 'c'])