import React, { useRef, useState } from 'react'

function Ref() {
  const counterRef=  useRef(0)
  const inputRef = useRef(null)

  const focusInput = ()=>{
    inputRef.current.focus()
  }

    const [count,setCount] =useState(0)
  const updateCounter = ()=>{
    counterRef.current = 10
    console.log(counterRef.current);
  }
  const increment = ()=>{
    setCount(count+1)
    console.log(`Ref : ${counterRef.current}`);
    
  }

  return (
    <div>
        <h1>Counter Ref : {counterRef.current}</h1> 
        <h1>Count : {count} </h1>
        <button onClick={increment} className="btn btn-primary">Increment</button>
        <button onClick={updateCounter} className="btn btn-primary">Update</button>
        <div className="container d-flex my-5">
            <input ref={inputRef} type="text" className="form-control" />
            <button onClick={focusInput} className="btn btn-primary ms-5">Focus Input</button>
        </div>
        </div>
  )
}

export default Ref