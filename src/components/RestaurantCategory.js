import RestaurantMenu from "./RestaurantMenu";
import ItemList from "./ItemList";


const RestaurantCategory=({data,showItems,setShowItems,dums})=>{
   
    const handleClick=()=>{
        setShowItems();

    };
    return(
  <div className="w-6/12 mx-auto bg-gray-50 shadow-lg p-4 my-4">
    <div className="flex justify-between cursor-pointer" onClick={handleClick}>
        <span className="font-bold text-lg">{data.title} ({data.items.length})</span>
        <span> {showItems?"⬇️": "⬆️"}</span>
    </div>
    {showItems && <ItemList items={data.items} dum={dums}/>}
   </div>
   );

};
export default RestaurantCategory;