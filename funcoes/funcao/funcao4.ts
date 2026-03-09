console.log(somar(10, 2));
// console.log(divisao(10, 0)); null


//não é obrigatório a soma do terceiro número
function somar(n1: number, n2: number, n3?: number): number {
    if (n3 != undefined)
        return n1 + n2 + n3

    return n1 + n2

}