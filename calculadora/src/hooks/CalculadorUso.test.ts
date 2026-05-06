import { renderHook, act } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { useCalculator } from "./CalculadorUso"

describe("useCalculator", () => {

    it("muestra números en display", () => {
        const { result } = renderHook(() => useCalculator())

        act(() => result.current.inputNumber("5"))
        expect(result.current.display).toBe("5")
    })

    it("concatena números", () => {
        const { result } = renderHook(() => useCalculator())

        act(() => result.current.inputNumber("1"))
        act(() => result.current.inputNumber("2"))

        expect(result.current.display).toBe("12")
    })

    it("limita a 9 caracteres", () => {
        const { result } = renderHook(() => useCalculator())

        "1234567899".split("").forEach(n =>
            act(() => result.current.inputNumber(n))
        )

        expect(result.current.display.length).toBeLessThanOrEqual(9)
    })

    it("realiza suma", () => {
        const { result } = renderHook(() => useCalculator())

        act(() => result.current.inputNumber("2"))
        act(() => result.current.handleOperator("+"))
        act(() => result.current.inputNumber("3"))
        act(() => result.current.handleEqual())

        expect(result.current.display).toBe("5")
    })

    it("maneja división por 0", () => {
        const { result } = renderHook(() => useCalculator())

        act(() => result.current.inputNumber("5"))
        act(() => result.current.handleOperator("/"))
        act(() => result.current.inputNumber("0"))
        act(() => result.current.handleEqual())

        expect(result.current.display).toBe("ERROR")
    })

    it("maneja números negativos como ERROR", () => {
        const { result } = renderHook(() => useCalculator())

        act(() => result.current.inputNumber("2"))
        act(() => result.current.handleOperator("-"))
        act(() => result.current.inputNumber("5"))
        act(() => result.current.handleEqual())

        expect(result.current.display).toBe("ERROR")
    })

    it("maneja overflow como ERROR", () => {
        const { result } = renderHook(() => useCalculator())

        "999999999".split("").forEach(n =>
            act(() => result.current.inputNumber(n))
        )
        act(() => result.current.handleOperator("+"))
        act(() => result.current.inputNumber("1"))
        act(() => result.current.handleEqual())

        expect(result.current.display).toBe("ERROR")
    })

    it("encadena operaciones", () => {
        const { result } = renderHook(() => useCalculator())

        act(() => result.current.inputNumber("2"))
        act(() => result.current.handleOperator("+"))
        act(() => result.current.inputNumber("3"))
        act(() => result.current.handleOperator("+"))
        act(() => result.current.inputNumber("4"))
        act(() => result.current.handleEqual())

        expect(result.current.display).toBe("9")
    })

    it("ignora input cuando está en ERROR", () => {
        const { result } = renderHook(() => useCalculator())

        act(() => result.current.inputNumber("2"))
        act(() => result.current.handleOperator("-"))
        act(() => result.current.inputNumber("5"))
        act(() => result.current.handleEqual())

        expect(result.current.display).toBe("ERROR")

        act(() => result.current.inputNumber("9"))
        expect(result.current.display).toBe("ERROR")
    })

    it("reemplaza display después de operador", () => {
        const { result } = renderHook(() => useCalculator())

        act(() => result.current.inputNumber("2"))
        act(() => result.current.handleOperator("+"))
        act(() => result.current.inputNumber("3"))

        expect(result.current.display).toBe("3")
    })

    it("no rompe si se presiona = múltiples veces", () => {
        const { result } = renderHook(() => useCalculator())

        act(() => result.current.inputNumber("2"))
        act(() => result.current.handleOperator("+"))
        act(() => result.current.inputNumber("3"))
        act(() => result.current.handleEqual())

        expect(result.current.display).toBe("5")

        act(() => result.current.handleEqual())
        expect(result.current.display).toBe("5")
    })

    it("ignora operador sin número previo", () => {
        const { result } = renderHook(() => useCalculator())

        act(() => result.current.handleOperator("+"))

        expect(result.current.display).toBe("0")
    })

})