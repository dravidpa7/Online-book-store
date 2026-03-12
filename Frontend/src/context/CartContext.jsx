import { createContext } from "react";

export const CartContext = createContext();

// function CartProvider({children}){
//     const [cart,setCart] = useState([])
    
//     const addToCart = (product) => {
//         setCart((prevCart) => {
//             const updatedCart = [...prevCart, product];
//             return updatedCart;
//         })
//     };

//     return(
//         <CartContext.Provider value={{cart,setCart,addToCart}}>
//           {children}
//         </CartContext.Provider>
//     )
// }

// export default CartProvider