import React from 'react'
import { useSelector } from 'react-redux'

function HomePage() {
  const user =  useSelector((state)=>state.user)
  console.log(user)

  return (
    <div>
      {user.id}
      <p>{user.username}</p>
      <p>{user.email}</p>
    </div>
  )
}

export default HomePage