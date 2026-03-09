console.log(divisao(10, 2));
// console.log(divisao(10, 0)); null

function divisao(n1: number, n2: number): number | null {
    let result = n1 / n2;
    return (result != Infinity ? result : null);
}