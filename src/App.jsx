
import { useMemo, useState } from 'react'
import './App.css'
import Parent from './components/Parent'
import Ref from './components/Ref'
import Users from './components/Users'

function App() {
  const [username,setUsername] = useState("Demo")
  const [number,setNumber] = useState(100)
 
   const result = useMemo(()=>{
    console.log("Calculating");    
      return number*10
    },[number])

  return (
    <>
     <h2>Result : {result} </h2>
     <h2>Username : {username}</h2>
     <button onClick={()=>setUsername("Max Miller")} className="btn btn-success">Change Name</button>
     <button onClick={()=>setNumber(200)} className="btn btn-success">Change Number</button>
      <Parent/>
      {/* <Users/>
      <Ref/> */}
    </>
  )
}

export default App
