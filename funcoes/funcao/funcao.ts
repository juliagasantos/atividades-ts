let result: number = 0;
//soma
console.log("Função somando 2 números")
console.log(somar(8, 5)); //imprimindo no console o retorno da função que estamos passando 2 argumentos
result = somar(8, 5); //atribuindo o retorno da função a uma variável
let juros = result * 0.1;
console.log(juros);

//divisão
console.log("Função dividindo 2 números")
dividir(10, 2)
let result2 = dividir(10, 2);
console.log(result2)

//soma
function somar(n1: number, n2:number) : number{ //função que soma 2 números e retorna o resultado
return n1 + n2
}

//divisão
function dividir(n1: number, n2:number) : void{ //função que divide 2 números e retorna o resultado
console.log(n1 / n2);
}