import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'
import { setUser } from '../stores/features/userSlice'

function Navbar() {

    const user = useSelector((state)=>state.user)
    const dispatch = useDispatch()

    function handleSetUser(){
        const userData = {
            id: 1,
            username:"tharath",
            email:"tharath@gmail.com"
        }
        dispatch(setUser(userData))
    }

  return (
    <div className='bg-blue-500 p-5 flex items-center gap-5'>
        <div>
            <p className='text-2xl'>Logo</p>
        
        </div>
        <div>
            <ul className='flex gap-3 text-xl'>
                <li>
                    <NavLink to='/'>Home</NavLink>
                </li>
                <li>
                    <NavLink to='/product'>Products</NavLink>
                </li>
                <li>
                    <NavLink to='/about'>About</NavLink>
                </li>
            </ul>
            <button onClick={handleSetUser} className='bg-red-500 active:scale-95'>set user</button>
        </div>
        <p>{user.username}</p>
    </div>
  )
}

export default Navbar