import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import { clearCart } from "../utils/CartSlice";

const Cart=()=>{
    const cartItems=useSelector((store)=>store.cart.items);
    console.log(cartItems);
    const dispatch=useDispatch();
    const handleClearCart=()=>{
        dispatch(clearCart());

    };
   return(
  
     <div className="text-center m-6 p-4  bg-[#FFF8ED]">
         <h1 className="text-2xl font-bold text-[#3A1D0B]">Cart</h1>
         <div className="w-6/12 m-auto bg-gray-50 border border-[#E7DCCB]">
            <button className="p-2 text-white m-2 rounded-lg bg-orange-600 hover:bg-orange-700 cursor-pointer" onClick={handleClearCart}>ClearCart</button>

            <ItemList items={cartItems} />
            {cartItems.length===0 && (<div className="text-center m-3 p-3 font-bold bg-[#FFF8ED]"><h1 className="text-[#3A1D0B]">🛍️ Cart is empty. Add items to the Cart!!!</h1><p className="text-gray-500 mt-2">
          Delicious food is waiting for you!
        </p></div>)}

         </div>
        
      </div>
   
   );

};
export default Cart;