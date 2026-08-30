import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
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
        </div>
    </div>
  )
}

export default Navbar