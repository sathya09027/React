import RestaurantMenu from "./RestaurantMenu";
import ItemList from "./ItemList";


const RestaurantCategory=({data,showItems,setShowItems,dums})=>{
   
    const handleClick=()=>{
        setShowItems();

    };
    return(
  <div className="w-6/12 mx-auto shadow-lg p-4 my-4 bg-white border border-[#E7DCCB]">
    <div className="flex justify-between cursor-pointer hover:text-orange-600" onClick={handleClick}>
        <span className="font-bold text-lg text-[#3A1D0B]">{data.title} ({data.items.length})</span>
        <span> {showItems?"⬇️": "⬆️"}</span>
    </div>
    {showItems && <ItemList items={data.items} dum={dums}/>}
   </div>
   );

};
export default RestaurantCategory;