import { useState } from "react";

const User=({name,location})=>{
    const[count,setCount]=useState(0);
    return(
        <div className="user-card">
            <h1>Count:{count}</h1>
            <button onClick={()=>setCount=(count+1)}>increased</button>
            <h2>name:{name}</h2>
            <h3>location:{location}</h3>
            <h3> contact:@sathya</h3>
        </div>
    );
};
export default User;