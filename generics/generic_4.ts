type OldProgrammer<T extends 'Cobol' | 'Fortran' = 'Cobol'> = {
  language: T,
  name: string
}

const MyGrandpaColleague:  OldProgrammer<'Cobol'> = {
 language:'Cobol',
 name: 'Dale'
}
