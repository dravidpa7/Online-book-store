import { createContext, useContext } from "react";
import { useState } from "react";
import { toast } from 'react-toastify';

const CartContext = createContext();

export const CartProvider = ({children})=>{
    const [cart,setCart] = useState([])    
    const notify = () => toast.success("Added to cart");
    const notifyRemove = () => toast.error("Removed from cart");

    const addToCart = (product) => {
        notify()
        setCart((prevCart) => {
            const updatedCart = [...prevCart, product];
            return updatedCart;
        })
    };

    const removeCart = (product) => {  
        
        function update(){
            notifyRemove()
            return cart.filter( p => p.bookId != product.bookId)
        }
        setCart(()=>update())
        };


    return(
        <CartContext.Provider value={{cart,setCart,addToCart,removeCart}}>
          {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within CartProvider");
    }
    return context;
};
