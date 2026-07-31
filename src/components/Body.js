import RestaurantCard from"./RestaurantCard";

import { useState,useEffect,useContext } from "react";
import Shimmer from "./Shimmer";
import mockData from "../utils/mockData";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import { WithPromotedLabel } from "../hoc/WithPromotedLabel";
import UserContext from "../utils/UserContext";



const Body = () => {
 const[listOfRestaurants,setListOfRestaurants]=useState([]);
 const[searchText,setSearchText]=useState("");
 const[filteredRestaurant,setFilteredRestaurant]=useState([]);
 const onlineStatus=useOnlineStatus();

 const  RestaurantCardPromoted = WithPromotedLabel(RestaurantCard);
 const{loggedInUser,setUser}=useContext(UserContext);

 useEffect(()=>{
  setListOfRestaurants(mockData);
  setFilteredRestaurant(mockData);
},[]);

if(onlineStatus===false)
  return(
<h1>Look like you are offline!!! please check your internet connection.</h1>
);



 return listOfRestaurants.length===0?<Shimmer/>: (
    <div className="body">
      <div className="flex items-center gap-5">
        <div className="flex items-center p-4 m-4 gap-4">
          <input type="text" className="border border-solid border-black rounded-xl" value={searchText} onChange={((e)=>{
            setSearchText(e.target.value);
          })}></input>
          <button className="px-4 py-2 bg-green-100 rounded-md" onClick={()=>{
            const filteredRestaurant=listOfRestaurants.filter((res)=> 
              res.name.toLowerCase().includes(searchText.toLowerCase()));
            setFilteredRestaurant(filteredRestaurant);
          }}>search</button>
        </div>
        <button className="ml-8 px-4 py-1 bg-gray-100 items-center rounded-lg h-50" onClick={()=>{
          const filteredList=listOfRestaurants.filter((res)=>res.avgRating>4);
          setFilteredRestaurant(filteredList);
        }}
        >Top Rated Restaurant</button>
        <div className="m-4 p-4 flex items-center gap-2">
          <label>UserName:</label>
        <input className="border border-black p-2" value={loggedInUser} onChange={(e)=>setUser(e.target.value)} ></input>
      </div>
      </div>
      
      

      <div className="flex flex-wrap">
          {filteredRestaurant?.map((restaurant)=>
          (<Link  key={restaurant.id} to={"/restaurants/"+restaurant.id}> {restaurant.promoted? (<RestaurantCardPromoted resData={restaurant}/>) : (<RestaurantCard resData={restaurant}/>)}</Link>
        ))}
         
         
        
      </div>
    </div>
  );
};

export default Body;