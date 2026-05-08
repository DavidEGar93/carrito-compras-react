import { ProductosContext } from "./ProductosContext"
import { useEffect, useState } from "react"

export const ProductosProvider = ({ children }) => {
    
      const [productos, setProductos] = useState([])  //ESTADO PARA LLAMAR A LOS PRODUCTOS, se guardarn "productos"
    
      const fetchProductos = async () => {
        const response = await fetch('https://fakestoreapi.com/products')
        const data = await response.json()
        console.log(data)
        setProductos(data)
      }
    
      useEffect(() => {   //llamamos al fetch productos al inicio
        fetchProductos()
      }, [])

    return (                 //por medio del context, se exporta Productos, es decir, el resultado del fetch, se agregan por medio de la app principal
        <ProductosContext.Provider value={{productos}}> 
            {children}
        </ProductosContext.Provider>
    )
}
