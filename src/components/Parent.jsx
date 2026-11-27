import React, { useCallback, useState } from 'react'
import Child from './Child'

function Parent() {
    const [count,setCount] = useState(0)
    const user = {
        name:"Miller"
    }
    const handleClick = useCallback(()=>{
        console.log("Child Button clicked");
        
    },[])
    
  return (
    <div className='container my-5'>
        <h2>Parent Count : {count} </h2>
        <button onClick={()=>setCount(count+1)} className="btn btn-primary">Increment</button>
        <Child  onClick={handleClick}/>
    </div>
  )
}

export default Parent