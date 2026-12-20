import mockMenu from "./mockMenu";
import { useState,useEffect } from "react";
const useResaturantMenu=(resId)=>{
    const[restaurant,setRestaurant]=useState(null);
    useEffect(()=>{
        const data=mockMenu.find((res)=>res.id===(resId));
        setRestaurant(data);

    },[resId]);
    return(restaurant);

};
export default useResaturantMenu;