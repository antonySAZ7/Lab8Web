export const operate = (a: number, b: number, op: string) => {
    if (op === "+") return a + b
    if (op === "-") return a - b
    if (op === "*") return a * b
    if (op === "/") return b === 0 ? "ERROR" : a / b
    return b
}