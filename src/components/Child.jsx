import React, { memo } from 'react'

const Child = memo(function Child({onClick}) {
    console.log("Child component rendered");
  
  return (
    <div className='border rounded p-5'>
        <h3>Inside Child</h3>
        {/* <h2>Hello {user.name}</h2> */}
        <button onClick={onClick} className="btn">Click Child</button>
    </div>
  )
})


export default Child