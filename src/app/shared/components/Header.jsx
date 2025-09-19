import React, { Children } from 'react'
import '../style/components/header.css'

function Header({children}) {
  return (
    <>
      <header>
        {children}
      </header>
    </>
  );
}

export function Photo({ foto }){
  return (
    //"https://c.pxhere.com/photos/f7/4c/smile_profile_face_male_portrait_young_person_glasses-451655.jpg!s2"
    <div className="container__perfile">
      <img src={foto} />
    </div>
  );
}

export function Title({ title, subtitle }){
  return (
    <div className="container__user">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

export default Header