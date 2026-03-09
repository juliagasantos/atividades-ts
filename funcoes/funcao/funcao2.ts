
tipoProduto("julia") //string
tipoProduto(25) //number
let result = tipoProduto(5)
console.log(result)

// tamnho recebe tanto nome quanto string
function tipoProduto(tamanho: number | string): void {
    if (typeof tamanho === 'number') {
        console.log("O tamanho é um número")
    } else {
        console.log("O tamanho é uma string")
    }
}