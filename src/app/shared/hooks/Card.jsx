import React from 'react'
import { LuNfc } from "react-icons/lu";
import { SiMastercard } from "react-icons/si";
import '../style/hooks/card.css'

function Card({ children, style}) {
  return (
    <>
    <div className='container__card' style={style}>
      {children}
    </div>
    </>
  )
}

export function CardBalance({ amount }) {
  return <div className="card__balance">$ {amount}</div>;
}

export function CardNfc({ children }) {
  return <div className="card__nfc">{children}<LuNfc size={40} color="white" /></div>;
}

export function CardFooter({ number, date }) {
  return (
    <div className="card__footer">
      <div className='date__card'>
        <h4>{number}</h4>
        <p>{date}</p>
      </div>
      <SiMastercard size={'60'} />
    </div>
  );
}


export default Card