export function somar(n1: number, n2: number): number {
    return n1 + n2;
}

export function dividir(n1: number, n2: number): number |null {
    let result = n1 / n2;
    return (result != Infinity ? result: null);
}

export function multiplicar(n1: number, n2: number): number {
    return n1 * n2;
}

export function subtrair(n1: number, n2: number): number {
    return n1 - n2;
}

export function turma14() : void{
    console.log("Calculadora desenvolvida pela turma 14.")
}