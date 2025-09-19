import React from 'react'
import "../../shared/style/modules/vista.css";

function Vista() {
    
  

    <>
      <form>
        <label htmlFor="fecha"> fecha</label>
        <input className='date' type="date"/>
        <label htmlFor="nombre">nombre</label>
        <input className='nombre' type="text" />
        <label htmlFor="descripcion"> descripcion</label>
        <input className='descripcion ' type="text" />
        <button className='Guardar' >Guardar</button>
      </form>


    </>
  
}

export default Vista
