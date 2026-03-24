import React, { useState, useRef } from 'react';
import './CodeInput.css'

const CodeInput = ({ onComplete, length = 6}) => {
    const [code, setCode] = useState(Array(length).fill(''))

    const inputsRef = useRef([])

    const handleChange = (index,value) => {
        if (!/^\d*$/.test(value)) return;

        const newCode = [...code]
        newCode[index] = value
        setCode(newCode)

        if (value && index < length - 1) {
            inputsRef.current[index + 1]?.focus();
        }

        if (newCode.every(digit => digit !== '')) {
        onComplete?.(newCode.join(''));
        }
    }

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !code[index] && index>0) {
            inputsRef.current[index-1]?.focus
        }
    }


    return <div className='code-input-container'>
        {code.map((digit,index) => (
            <input
                key={index}
                ref={el => inputsRef.current[index] = el}
                type = 'text'
                maxLength={1}
                value={digit}
                onChange={e => handleChange(index,e.target.value)}
                onKeyDown={e => handleKeyDown(index, e)}
                className='code-input'
            />
        )
        )}
    </div>
}

export default CodeInput