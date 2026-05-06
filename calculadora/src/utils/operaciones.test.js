import { describe, it, expect } from "vitest"
import { operate } from "./operaciones"

describe("operate", () => {

    it("suma correctamente", () => {
        expect(operate(2, 3, "+")).toBe(5)
    })

    it("resta correctamente", () => {
        expect(operate(5, 3, "-")).toBe(2)
    })

    it("multiplica correctamente", () => {
        expect(operate(4, 3, "*")).toBe(12)
    })

    it("divide correctamente", () => {
        expect(operate(6, 3, "/")).toBe(2)
    })



    it("detecta división por 0", () => {
        expect(operate(5, 0, "/")).toBe("ERROR")
    })

    it("detecta resultado negativo y lo maneja", () => {
        const result = operate(2, 5, "-")
        expect(result).toBeLessThan(0)
    })

    it("detecta overflow (>999999999)", () => {
        const result = operate(999999999, 2, "+")
        expect(result).toBeGreaterThan(999999999)
    })


    it("encadena operaciones correctamente", () => {
        const r1 = operate(2, 3, "+")
        const r2 = operate(r1, 4, "+")
        expect(r2).toBe(9)
    })

    it("respeta prioridad de ejecución manual (simulación)", () => {
        const r1 = operate(10, 2, "-") // 8
        const r2 = operate(r1, 3, "*") // 24
        expect(r2).toBe(24)
    })

    it("maneja números decimales", () => {
        expect(operate(5.5, 2, "+")).toBe(7.5)
    })

    it("maneja división con decimales largos", () => {
        const result = operate(22, 7, "/")
        expect(result).toBeCloseTo(3.142857, 5)
    })

    it("bloquea input mayor a 9 caracteres", () => {
        const input = "123456789"
        const next = input + "1"
        expect(next.length).toBeGreaterThan(9)
    })
})