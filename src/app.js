import React, {useCallback, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";



function PasswordGenerate() {
    const [password,setPassword] = useState();
    const [lowerCase,setLowerCase] = useState(false);
    const [upperCase,setUppercase] = useState(false);
    const [digits,setDigits] = useState(false);
    const [specialCharacter,setCharacter] = useState(false);
    const [length,setLength] = useState(10);

    const CreatePassword = useCallback(()=>{
        let dummyPassword = "";
        const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const lower = "abcdefghijklmnopqrstuvwxyz";
        const number = "0123456789";
        const specialChars = "!@#$%^&*()_+[]{}|;:',.<>?/`~-=\\";



        if(upperCase)
            dummyPassword += upper;
        if(lowerCase)
            dummyPassword += lower;
        if(digits)
            dummyPassword += number;
        if(specialCharacter)
            dummyPassword += specialChars;

        let finalPassword = "";
        for(let i=0;i<length;i++)
        {
            if(dummyPassword !== "")
                finalPassword += dummyPassword[(Math.floor(Math.random()*dummyPassword.length))];
        }
        setPassword(finalPassword);

    },[lowerCase,upperCase,digits,specialCharacter,length])

    useEffect(()=>{
        CreatePassword();
    },[lowerCase,upperCase,digits,specialCharacter,length])

    return (
        <>
            <div className="container">
                <h2>Customize your password</h2>

                <div className="section">
                    <div className="range-container">
                        <label >Input Length:</label>
                        <input type="range" min="4" max="20"  id="lengthRange" onChange={(e)=>setLength(e.target.value)}/>
                        <div className="range-value" id="rangeValue">{length}</div>
                    </div>

                    <div className="checkbox-container">
                        <label><input type="checkbox" onChange={()=>setUppercase(!upperCase)}/> Upper Case</label>
                        <label><input type="checkbox" onChange={()=>setLowerCase(!lowerCase)}/> Lower Case</label>
                        <label><input type="checkbox"  onChange={()=>setDigits(!digits)}/> Digits</label>
                        <label><input type="checkbox" onChange={()=>setCharacter(!specialCharacter)}/> Special Character</label>
                    </div>
                </div>

                <div className="section output">{password} </div>
            </div>
        </>

    )
}

const reactRoot = ReactDOM.createRoot(document.getElementById('root'));
reactRoot.render(<PasswordGenerate />);