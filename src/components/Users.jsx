import React from 'react'
import { useFetch } from '../hooks/useFetch'

function Users() {
  const usersList =  useFetch('https://jsonplaceholder.typicode.com/users')
  console.log(usersList);
  
  return (
    <div className='container my-5'>
        <h1>Users List</h1>
        <ol>
            {
                usersList?.map(user=>(
                    <li key={user?.id}> {user.name}  </li>
                ))
            }
        </ol>
    </div>
  )
}

export default Users