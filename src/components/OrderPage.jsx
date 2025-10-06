import React, { useContext, useEffect, useState } from "react"
import { AppContext } from "../context/AppContext"
import { assets } from "../assets/assets"
import { toast } from "react-toastify"


const OrderPage = () => {
    const {products, cartItems, updateCartItem, deleteCartItem }= useContext(AppContext)

    const [cartArr, setCartArr]= useState([])
    const getCart = () => {
    let Arr = [];
    for (const key in cartItems) {
        const product = products.find((el) => el._id === key);
        if (product) {
        const productWithQuantity = { ...product, quantity: cartItems[key] };
        Arr.push(productWithQuantity);
        }
    }
    setCartArr(Arr);
    };

    useEffect(()=> {
     getCart()   
    },[products, cartItems])
    return (
        <div className="flex md:flex-row py-20 max-w-6xl w-full mx-auto">
            <div className='flex-1'>
                <h1 className="text-3xl font-medium mb-6">
                    Shopping Cart
                </h1>

                <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
                    <p className="text-left">Product Details</p>
                    <p className="text-center">Subtotal</p>
                    <p className="text-center">Action</p>
                </div>

                {cartArr.map((product, index) => (
                    <div key={index} className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium pt-3">
                        <div className="flex items-center md:gap-6 gap-3">
                            <div className="cursor-pointer w-24 h-24 flex items-center justify-center border border-gray-300 rounded overflow-hidden">
                                <img className="max-w-full h-full object-cover" src={product.image} alt={product.name} />
                            </div>
                            <div>
                                <p className="hidden md:block font-semibold">{product.name}</p>
                                <div className="font-normal text-gray-500/70">
                                    <p>Weight: <span>{product.weight || "N/A"}</span></p>
                                    <div className='flex items-center'>
                                        <p>Qty:</p>
                                        <select 
                                            onChange={(e) => {
                                                updateCartItem(product._id, Number(e.target.value));
                                                toast.success('Updated successfully!');
                                            }} 
                                            value={cartItems[product._id]} 
                                            className='outline-none'
                                            >
                                            {Array(5).fill('').map((_, index) => (
                                                <option key={index} value={index + 1}>{index + 1}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p className="text-center">${Number(product.offerPrice) * Number(product.quantity)}</p>
                        <button onClick={()=> deleteCartItem(product._id)} className="cursor-pointer mx-auto">
                            <img  className='inline-block w-6 h-6' src={assets.remove_icon} alt="" />
                        </button>
                    </div>)
                )}


            </div>
        </div>
    )
}

export default OrderPage