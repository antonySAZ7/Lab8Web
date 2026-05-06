import { useState } from "react"

export const useCalculator = () => {
    const [display, setDisplay] = useState("0")
    const [prev, setPrev] = useState<number | null>(null)
    const [operator, setOperator] = useState<string | null>(null)
    const [waiting, setWaiting] = useState(false)

    const validate = (value: number) => {
        if (value < 0 || value > 999999999) return "ERROR"
        return String(value)
    }

    const compute = (a: number, b: number, op: string) => {
        if (op === "+") return validate(a + b)
        if (op === "-") return validate(a - b)
        if (op === "*") return validate(a * b)
        if (op === "/") {
            if (b === 0) return "ERROR"
            return validate(a / b)
        }
        return String(b)
    }

    const inputNumber = (num: string) => {
        if (display === "ERROR") return

        if (waiting) {
            setDisplay(num)
            setWaiting(false)
            return
        }

        if (display.length >= 9) return

        setDisplay(display === "0" ? num : display + num)
    }

    const handleOperator = (op: string) => {
        if (display === "ERROR") return

        const current = Number(display)

        if (prev !== null && operator) {
            const result = compute(prev, current, operator)

            if (result === "ERROR") {
                setDisplay("ERROR")
                setPrev(null)
                setOperator(null)
                return
            }

            setDisplay(result)
            setPrev(Number(result))
        } else {
            setPrev(current)
        }

        setOperator(op)
        setWaiting(true)
    }

    const handleEqual = () => {
        if (!operator || prev === null) return

        const result = compute(prev, Number(display), operator)

        setDisplay(result)
        setPrev(null)
        setOperator(null)
        setWaiting(true)
    }

    return {
        display,
        inputNumber,
        handleOperator,
        handleEqual
    }
}