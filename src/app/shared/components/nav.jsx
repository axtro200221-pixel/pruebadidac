import React from 'react'
import { NavLink } from 'react-router-dom'

function Nav({ children, style }) {
  return (
    <div className='navegation__box'>
        <ul className='navegation__list' style={style}>
            {children}
        </ul>
    </div>
  )
}

export function List ({ icon, to, clase }) {
    return (
        <>
        <NavLink to={to}>
            <li className={ clase }>
                {icon}
            </li>
        </NavLink>
        </>
    )
}

export default Nav