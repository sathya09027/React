import RestaurantCard from "../components/RestaurantCard"

export const WithPromotedLabel=(RestaurantCard)=>{
    return(props)=>
    {
        return(
            <div>
                <label className="absolute bg-black text-white rounded-lg m-2 p-2">Promoted</label>
                <RestaurantCard {...props}/>
            </div>
        );
    };
};