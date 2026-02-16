import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({children}) => {

    const [cart,setCart] = useState([]);
    const [user,setUser] = useState(null);

    const addToCart = (food)=>{
        setCart([...cart,food]);
    };

    const removeFromCart = (index)=>{
        const updated = cart.filter((_,i)=> i!==index);
        setCart(updated);
    };

    return (
        <AppContext.Provider value={{cart,setCart,user,setUser,addToCart,removeFromCart}}>
            {children}
        </AppContext.Provider>
    )
}
