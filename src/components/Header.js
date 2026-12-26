import { LOGO_URL } from "../utils/constants";
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
import { useSelector } from "react-redux";



const Header = () => {
  
  const[btnNameReact,setBtnNameReact]=useState("login");
  const onlineStatus=useOnlineStatus();
  const {loggedInUser}=useContext(UserContext);
  const cartItems=useSelector((store)=>store.cart.items);
 


  useEffect(()=>{
    console.log("useeffect called"),[btnNameReact];
  });
  return (
   
    <div className="flex justify-between text-white shadow-lg  bg-[#3A1D0B] ">
      <div className="w-62">
        <img
          className="shadow-lg w-full h-auto object-contain" alt="foodiego"
          src={LOGO_URL}
        />
      </div>
      <div className="flex items-center">
        <ul className="flex p-4 m-4">
          <li className="px-3">Online status:{onlineStatus? "✅": "🔴"}</li>
          <li className="px-3"><Link to="/">🏡 Home</Link></li>
          <li className="px-3"><Link to="/home/About">ℹ️ About</Link></li>
          <li className="px-3"><Link to="/home/Contact">📞 Contact</Link></li>
          <li className="px-3"><Link to="/home/Grocery">🛒 Grocery</Link></li>
          <li className="px-3  text-sm"><Link to="/home/Cart">🛍️ Cart({cartItems.length})</Link></li>
          <button className="cursor-pointer" onClick={()=>{btnNameReact==="login"?
            setBtnNameReact("logout"):
            setBtnNameReact("login");}}>🔐 {btnNameReact}</button>
            <li className="px-4 font-bold">👤 {loggedInUser}</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;