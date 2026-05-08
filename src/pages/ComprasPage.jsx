import React from 'react'
import { Card } from '../components/Card'
import { ProductosContext } from '../context/ProductosContext'
import {useContext} from "react"
import { CarritoContext } from '../context/CarritoContext'

export const ComprasPage = () => {
 
  const {productos } = useContext( ProductosContext)   //se trae productos desde el context, (apprincipal(carritoapp) > productosprovider)

  const {  agregarCompra,  eliminarCompra } = useContext(CarritoContext)

  const handleAgregar = (compra) =>{
   agregarCompra(compra)
  }
  
  const handleQuitar = (id) =>{
    eliminarCompra(id)
  }
 
  return (  //se va a mapear usando CARD, y usando la info del fetchproducts (ya guardado en productos)
    <>
      <h1>Compras:</h1>
      <hr />
      {productos.map(producto => (
        <Card
          key={producto.id}
          imagen={producto.image}    //imagen viene de card,   producto.image del target de la api
          titulo={producto.title}
          descripcion={producto.description}
          precio={producto.price}
          handleAgregar={() => handleAgregar(producto)}
          handleQuitar={() => handleQuidar(producto.id)}
        >
        </Card>
      ))}

    </>
  )
}
