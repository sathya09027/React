import mockMenu from "../utils/mockMenu";
import { useParams} from "react-router-dom";
import useResaturantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";



const RestaurantMenu=()=>{
  const[showIndex,setShowItems]=useState(0);
   const{resId}=useParams();
   const restaurant=useResaturantMenu(resId);
   const dummy="dummy data";
   if(!restaurant){
    return <h1>Restaurant not found.</h1>;

   };


   

    return(
      <div className="text-center bg-[#FFF8ED] ">
        <div className="border border-[#E7DCCB] rounded-lg">
        <h1 className="text-2xl font-bold my-4">{restaurant.name}</h1>
        <h2 className="font-bold text-lg my-2">{restaurant.cuisines.join(",")} - {restaurant.costForTwo}</h2>
        
        {restaurant.categories.map((category,index)=>(<RestaurantCategory key={category.id} data={category}
        showItems={index=== showIndex ? true : false}
        setShowItems={()=>setShowItems(index)} dums={dummy}
        />))}
        </div>
      </div>
    );
  };
  export default RestaurantMenu;
        

        
    

