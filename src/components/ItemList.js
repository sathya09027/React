import { useDispatch } from "react-redux";
import { addItem } from "../utils/CartSlice";

const ItemList=({items,dum})=>{
    console.log(dum);
    const dispatch=useDispatch();
    const handleAddItem=(item)=>{
        console.log(item);
        dispatch(addItem(item));

    };
    return(
        <div>
            {items.map((item)=>(
              <div key={item.id} className="flex justify-between border-gray-200 py-6">
                <div className="border-b-2 p-2 m-2 text-left  w-9/12 ">
                    <h3 className="font-semibold py-2 text-[#3A1D0B]">{item.name}</h3>
                    <p className="font-semibold py-2 text-[#15803D]">{item.price}</p>
                    <p className="text-sm py-2 text-[#78716C]">⭐{item.avgRating}</p>
                    <p className="text-sm py-2 text-[#78716C]">{item.description}</p>
                </div>
                <div className="w-3/12 p-4">
                <img src={item.imageId} alt={item.name} />
                <div className="relative">
                <button className="px-2 py-1 rounded-lg bg-[#3A1D0B] text-white text-sm absolute bottom-1 cursor-pointer" onClick={()=>handleAddItem(item)}>ADD+</button>
                </div>
                </div>
                </div>

            ))}
        </div>
    );
};
export default ItemList;