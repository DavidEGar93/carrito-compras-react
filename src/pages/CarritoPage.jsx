import { CarritoContext } from "../context/CarritoContext"
import {useContext} from "react"



export const CarritoPage = () => {

  const { listaCompras, agregarCompra, aumentarCantidad, disminuirCantidad, eliminarCompra } = useContext(CarritoContext)

  const calcularTotal = () => {
    return listaCompras.reduce((total, item) => total+ item.price * item.cantidad, 0).toFixed(2)
  //de la lista de comppras, tomamos 2 elementos nuevos, total e eitem, se multimplicara el precio * la cantidad
  }

  const handleImpresion= () =>{
    print()
  }

  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Precio</th>
            <th scope="col">Cantidad</th>
            <th scope="col">Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {
            listaCompras.map(item => ( //se mapea la info para mostrarla dentro del carrito
              <tr key={item.id}>
                <th>{item.title}</th>
                <td>{item.price}</td>
                <td>
                  <button className="btn btn-ouline-primary" onClick={() => disminuirCantidad (item.id)}>-</button>
                  <button className="btn btn-primary">{item.cantidad}</button>
                  <button className="btn btn-ouline-primary" onClick={() => aumentarCantidad (item.id)}>+</button> 
                </td>
                <td><button type="button" className="btn btn-danger" onClick={()=>eliminarCompra(item.id)}>Eliminar</button></td>
              </tr>
            ))
          }

          <th><b>TOTAL:</b></th>
          <td></td>
          <td>${calcularTotal()}</td>
          <td></td>

        </tbody>
      </table>
      <div className="d-grid gap-2">
        <button className="btn btn-primary" onClick={handleImpresion} disabled={listaCompras<1}>Comprar</button>
      </div>
    </>
  )
}




