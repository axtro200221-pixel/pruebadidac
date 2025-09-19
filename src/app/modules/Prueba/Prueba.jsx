import React, { useState } from 'react'

function Prueba() {

  const [user, setUser] = useState({
    username: "",
    pasword: ""
  })

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(user);

    console.log("enviado!")
  }

  const handleUserInput = (e) => {
    setUser({ ...user, username: e.target.value })
  }

  const handlePawordInput = (e) => {
    setUser({ ...user, pasword: e.target.value })
  }


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username"> usuario </label>
          <input
            id="username"
            type="text"
            value={user.username}
            onChange={handleUserInput} />
        </div>

        <div>
          <label htmlFor="pasword"> econtraseña </label>
          <input
            id="pasword"
            type="pasword"
            value={user.pasword}
            onChange={handlePawordInput} />
        </div>

        <button>enviar</button>
      
      </form>

      <button onClick={ () => setUser ({username:"", pasword:"" })  }>logout</button>
    </div>
  )
}

export default Prueba
