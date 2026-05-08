import { useState } from "react"
import '../styles/card.css'

export const Card = ({ imagen, titulo, descripcion, precio, handleAgregar, handleQuitar,handleAumentar,handleDisminuir }) => { 
                 //elementos a recibir, desde COMPRAS PAGE
                
    const [added, setAdded] = useState(false)  //state para saber si esta agregada la info

    const clickAgregar = () => {  //si se hace click en agregar...
        handleAgregar(),
        setAdded(true)            
    }

        const clickQuitar = () => {
         handleQuitar(),
        setAdded(false)
    }


    return (    //se imprime el contenido de la tarjeta, 
        <div className="tarjeta">
            <img src={imagen} alt={titulo} className="tarjeta-imagen" />
            <div className="tarjeta-contenido">
                <h3 className="tarjeta-titulo">{titulo}</h3>
                <p className="tarjeta-descripcion">{descripcion}</p>
                <p className="tarjeta-precio">{precio}</p>

                {added ?   //el ternario inicia, si added esta agregado, se va a quitar 
                    <button type="button"
                        className="boton-quitar"
                        onClick={clickQuitar}>   
                        Quitar del carrito
                    </button>

                    :                           //si no esta agregado, se va a agregar

                    <button type="button"
                        className="boton-agregar"
                       onClick={clickAgregar}>
                        Agregar al Carrito
                    </button>

                }
            </div>
        </div>
    )
}

