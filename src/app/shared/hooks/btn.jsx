import React from 'react'

function Btn({ children, onClick }) {
  return (
    <button className='btn__box' onClick={onClick}>
      {children}
    </button>
  )
}

export function Icon ({ children, style }) {
  return (
    <>
    <div className='btn__box__icon' style={style}>
      {children}
    </div>
    </>
  )
}
export function TitleBtn ( {title} ) {
  return (
    <>
      <p>{title}</p>
    </>
  )
}

export default Btn