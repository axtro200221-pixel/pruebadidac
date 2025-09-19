import React from 'react'
import { useState } from 'react'

function Formulario() {

    const  [value, setValues] = useState({
            nombre: "",
            pasword: "",
        });

    const handleInputChange = (e) => {

        const { name, value } = e.target.value;
        setValues({
            ...value,
            [name]: value,
        });
    };

    const [usuario, setUsuarios] = useState([])


    const handleForm = (e) => {
        e.preventDefault();
        console.log(value);

        const nuevoUsuario =  {
            nombre: value.nombre,
            pasword: value.pasword,
        };

        setUsuarios([...usuario, nuevoUsuario]);

        setValues({
            nombre: "",
            pasword: "",
        });

    };



    return (
        <>
            <form onSubmit={handleForm}>

                <div className="campo">
                    <label htmlFor="nombre">Nombre:</label>
                    <input
                        id="nombre"
                        type="text"
                        name ="nombre"
                        value={value.nombre}
                        onChange={handleInputChange}
                    />
                </div>

                <div className="campo">
                    <label htmlFor="pasword">pasword:</label>
                    <input
                        id="pasword"
                        type="pasword"
                        name="pasword"
                        value={value.pasword}
                        onChange={handleInputChange}
                    />
                </div>

                <button type='submit'>enviar</button>
            </form>

            <hr />


            <div className="lista-usuarios">
                <h2>Usuarios Registrados</h2>
                {usuario.length > 0 ? (
                    usuario.map((usuario, index) => (
                        <div key={index} className="tarjeta-usuario">
                            <p><strong>Nombre:</strong> {usuario.nombre}</p>
                            <p><strong>Password:</strong> {usuario.pasword}</p>
                        </div>
                    ))
                ) : (
                    <p>No hay usuarios registrados.</p>
                )}
            </div>
        </>
    )
};

export default Formulario
