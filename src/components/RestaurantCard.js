import{CDN_URL}from"../utils/constants";
import UserContext from "../utils/UserContext";
import { useContext } from "react";



const RestaurantCard = (props) => {
  const{loggedInUser}=useContext(UserContext);
  const {resData}= props;
  const{
    cloudinaryImageId,
    name,
    avgRating,
    cuisines,costForTwo,deliveryTime}=resData;
  console.log(name, cloudinaryImageId);

  return (
    <div className="m-4 p-4 w-[250px] bg-gray-100 rounded-lg " >
      <img
        className="rounded-lg h-40 w-full object-cover"
        alt="res-logo"
        src={
          CDN_URL +
          cloudinaryImageId
          }
       />
      <h3 className="font-bold text-lg py-4">{name}</h3>
      <h4 className="py-2">{cuisines.join(", ")}</h4>
      <h4 className="py-2">{costForTwo}</h4>
      <h4 className="py-2">⭐{avgRating}</h4>
      <h4 className="py-2">Delivery Time:{deliveryTime}</h4>
      <h4 className="py-2">User:{loggedInUser}</h4>
    </div>
  );
};
export default RestaurantCard;