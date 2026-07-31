const ItemList=({items,dum})=>{
    console.log(dum);
    return(
        <div>
            {items.map((item)=>(
              <div key={item.id} className="flex justify-between border-gray-200 py-6">
                <div className="border-b-2 p-2 m-2 text-left  w-9/12 ">
                    <h3 className="font-semibold py-2">{item.name}</h3>
                    <p className="font-semibold py-2">{item.price}</p>
                    <p className="text-sm text-gray-500 py-2">⭐{item.avgRating}</p>
                    <p className="text-sm text-gray-500 py-2">{item.description}</p>
                </div>
                <div className="w-3/12 p-4">
                <img src={item.imageId} alt={item.name} />
                <div className="relative">
                <button className="px-2 py-1 rounded-lg bg-black text-white text-sm absolute bottom-1 ">ADD+</button>
                </div>
                </div>
                </div>

            ))}
        </div>
    );
};
export default ItemList;