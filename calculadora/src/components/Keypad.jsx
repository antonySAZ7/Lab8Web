import Button from "./Button"

const Keypad = ({ onNumber, onOp, onEqual }) => {
    return (
        <div className="keypad">
            {"789456123".split("").map(n =>
                <Button key={n} label={n} onClick={onNumber} />
            )}
            <Button label="0" onClick={onNumber} className="zero" />
            {["+", "-", "*", "/"].map(op =>
                <Button key={op} label={op} onClick={onOp} className="op" />
            )}
            <Button label="=" onClick={onEqual} className="equal" />
        </div>
    )
}

export default Keypad
