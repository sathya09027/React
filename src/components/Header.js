import { LOGO_URL } from "../utils/constants";
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";


const Header = () => {
  const[btnNameReact,setBtnNameReact]=useState("login");
  const onlineStatus=useOnlineStatus();
  const {loggedInUser}=useContext(UserContext);
 


  useEffect(()=>{
    console.log("useeffect called"),[btnNameReact];
  });
  return (
   
    <div className="flex justify-between bg-pink-50 shadow-lg sm:bg-yellow-100 lg:bg-green-100">
      <div className="w-40">
        <img
          className="shadow-lg"
          src={LOGO_URL}
        />
      </div>
      <div className="flex items-center">
        <ul className="flex p-4 m-4">
          <li className="px-3">online status:{onlineStatus? "✅": "🔴"}</li>
          <li className="px-3"><Link to="/">Home</Link></li>
          <li className="px-3"><Link to="/About">About</Link></li>
          <li className="px-3"><Link to="/Contact">Contact</Link></li>
          <li className="px-3"><Link to="/Grocery">Grocery</Link></li>
          <li className="px-3">Cart</li>
          <button className="login" onClick={()=>{btnNameReact==="login"?
            setBtnNameReact("logout"):
            setBtnNameReact("login");}}>{btnNameReact}</button>
            <li className="px-4 font-bold">{loggedInUser}</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;