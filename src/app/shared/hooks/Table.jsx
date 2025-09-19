import React from 'react'

function Table({ title, parrafo, children }) {
  return (
    <div className='box__table__transaction'>
        <div className='table__title'>
            <h4>{title}</h4>
            <p>{parrafo}</p>
        </div>
        {children}
    </div>
  )
}

export function Datos ({ icon, title, fecha, ingreso, hora }) {
    return (
        <>
        <div className="data__transaction">
            <img src={icon} alt="" />
            <div className='transaction__title'>
                <h5>{title}</h5>
                <p>{fecha}</p>
            </div>
            <div className="transaction__money">
                <h5>{ingreso}</h5>
                <p>{hora}</p>
            </div>
        </div>
        </>
    )
}

export default Table