import React, { useState } from 'react'



export default function TextForm(props) {
    const handleUpClick = () => {
        console.log("Uppercase Was Clicked.")
        let newText = text.toUpperCase();
        setText(newText)
    }
    const handleUpClickLower = () => {
        console.log("Lowercase was Clicked.")
        let newText = text.toLowerCase();
        setText(newText)
    }
    const handleUpClickCapit = () => {
        console.log("Capitalize was Clicked.");
        let newText = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
        setText(newText);
    }

    const handleOnChange = (event) => {
        console.log("Uppercase Was On change.")
        setText(event.target.value)
    }
    const [text, setText] = useState("Enter text here :");
    return (
        <div>
            <h1>{props.heading}</h1>
            <div className="mb-3">
                <textarea className="form-control" value={text} onChange={handleOnChange} id="myBox" rows="8"></textarea>
            </div>
            <div class="Button">
            <button className='btn btn-primary' onClick={handleUpClick}>Convert To UpperCases</button>
            <button className='btn btn-primary' onClick={handleUpClickLower}>Convert To LowerCases</button>
            <button className='btn btn-primary' onClick={handleUpClickCapit}>Convert To Capitalize</button>
        </div>
        </div>
    )
}
