import { useCalculator } from "../hooks/CalculadorUso"
import Display from "./Display"
import Keypad from "./Keypad"

const Calculator = () => {
    const { display, inputNumber, handleOperator, handleEqual } = useCalculator()

    return (
        <div className="calculator">
            <Display value={display} />
            <Keypad
                onNumber={inputNumber}
                onOp={handleOperator}
                onEqual={handleEqual}
            />
        </div>
    )
}

export default Calculator
