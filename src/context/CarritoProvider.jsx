import { CarritoContext } from './CarritoContext'
import { useReducer } from "react"

const initialState = []

export const CarritoProvider = ({ children }) => {

    //Inicia comprasReducer, donde se realizaran las acciones tomando la estructura (dispatch)  
    const comprasReducer = (state = initialState, action = {}) => {
        switch (action.type) {
            case '[CARRITO] Agregar Compra':
                return [...state, action.payload] //retorna el mismo estado + la compra (action.payload)

            case '[CARRITO] Aumentar Cantidad Compra':
                return state.map(item => {
                    const cant = item.cantidad + 1
                    if (item.id == action.payload) return { ...item, cantidad: cant } //si los ids coinciden retorna la canitidad agregada +1
               return item
                })

            case '[CARRITO] Disminuir Cantidad Compra':
                return state.map(item => {
                    const cant = item.cantidad - 1
                    if (item.id == action.payload && item.cantidad > 1) return { ...item, cantidad: cant } //si los ids coinciden, y el item es > 1
               return item
                })

            case '[CARRITO] Eliminar Compra':
                return state.filter(compra => compra.id !== action.payload)// de la compra filtrara usando el id, y muestra el resto
            default:
                return state

        }
    }

    const [listaCompras, dispatch] = useReducer(comprasReducer, initialState)

    //Inicia diispatch (estructura de las acciones)
    const agregarCompra = (compra) => {
        compra.cantidad = 1
        const action = {
            type: '[CARRITO] Agregar Compra',
            payload: compra
        }
        dispatch(action)
    }


    const aumentarCantidad = (id) => {
        const action = {
            type: '[CARRITO] Aumentar Cantidad Compra',
            payload: id
        }
        dispatch(action)
    }


    const disminuirCantidad = (id) => {
        const action = {
            type: '[CARRITO] Disminuir Cantidad Compra',
            payload: id
        }
        dispatch(action)
    }


    const eliminarCompra = (id) => {
        const action = {
            type: '[CARRITO] Eliminar Compra',
            payload: id
        }
        dispatch(action)
    }


    return (
        <CarritoContext.Provider value={{ listaCompras, agregarCompra, aumentarCantidad, disminuirCantidad, eliminarCompra }}>
            {children}
        </CarritoContext.Provider>
    )
}
