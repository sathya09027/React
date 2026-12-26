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
    <div className="m-4 p-4 w-[250px] min-h-105 flex flex-col rounded-lg bg-[#FFFFFF] border border-[#E7DCCB] " >
      <img
        className="rounded-lg h-40 w-full object-cover"
        alt="res-logo"
        src={
          CDN_URL +
          cloudinaryImageId
          }
       />
      <h3 className="font-bold text-lg py-4 text-[#3A1D0B]">{name}</h3>
      <h4 className="py-2 text-[#78716C]">{cuisines.join(", ")}</h4>
      <h4 className="py-2 text-[#57534E]">{costForTwo}</h4>
      <h4 className="py-2 text-[#15803D]">⭐{avgRating}</h4>
      <h4 className="py-2 text-[#EA580C]">Delivery Time:{deliveryTime}</h4>
      <h4 className="py-2 text-[#3A1D0B]">User: {loggedInUser}</h4>
    </div>
  );
};
export default RestaurantCard;