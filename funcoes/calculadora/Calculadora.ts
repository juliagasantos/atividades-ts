import readline = require("readline-sync");
import { dividir, multiplicar, somar, subtrair } from "./operacoes/calculos";

let resultDiv: number | null;

let n1 = readline.questionFloat("Digite o primeiro número: ");
let n2 = readline.questionFloat("Digite o primeiro número: ");

console.log(`O resultado da soma é: ${somar(n1, n2)}`);
console.log(`O resultado da multiplicação é: ${multiplicar(n1, n2)}`);
console.log(`O resultado da subtração é: ${subtrair(n1, n2)}`);

resultDiv = dividir(n1,n2);

if(resultDiv !== null){
    console.log(`O resultado da divisão é: ${resultDiv}`)
}else{
    console.log("Não é possível dividir por 0")
}
