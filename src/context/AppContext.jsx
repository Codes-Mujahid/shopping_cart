import { createContext, useEffect, useState } from "react";
import { dummyProducts } from "../assets/assets.js";
import { toast } from "react-toastify";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const [products, setProducts]= useState([]);
  const [cartItems, setCartItems]= useState({});

  const fetchProducts= async()=> {
    setProducts(dummyProducts.slice(1, 11))
  };

  const addToCart= (itemId)=> {
    let cartData= structuredClone(cartItems)
    console.log(cartData);
    if(cartData[itemId]) { // false
      cartData[itemId] +=1
    } else {
      cartData[itemId]=1
    }
    setCartItems(cartData)
    toast.success('Added to cart')
  }

  const updateCartItem= (itemId, quantity)=> {
    let cartData= structuredClone(cartItems)
    cartData[itemId]= quantity
    setCartItems(cartData)
  }

const deleteCartItem = (itemId) => {
  let cartData = { ...cartItems };
  if (cartData[itemId]) {   // true
    cartData[itemId] -= 1;
    console.log(cartData);
    if (cartData[itemId] === 0) {
      delete cartData[itemId];
    }
    setCartItems(cartData);
    toast.error('Removed successfully');
  }
};


  useEffect(()=> {
    fetchProducts();
  },[])

  const value = {products, cartItems, addToCart, updateCartItem, deleteCartItem};

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};
