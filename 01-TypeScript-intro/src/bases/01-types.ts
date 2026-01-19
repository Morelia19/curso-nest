export let name:string = "Morelia";
export const age: number = 21;
export const isValid:boolean = true;

name="Paola"

export const templateString = `Esto es un string
multilínea
que puede tener
"
'
inyectar valores ${ name }
expresiones ${1+1}
números: ${age}
booleanos: ${isValid}`

console.log(templateString)