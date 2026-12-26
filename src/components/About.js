


import UserClass from "./UserClass";
import { Component } from "react";
class About extends Component{
    constructor(props){
        super(props);
        console.log("parent constructor");
    }
    componentDidMount(){
        console.log("parent component Did Mount");
    }
    
    render(){
        console.log("parent render");
    
    return(
        <div className="text-center w-6/12 m-auto my-auto bg-[#fff8ed]">
            <h1 className="font-bold p-3 m-2 text-[#3A1D0B]"> About </h1>
            <h2 className="text-lg font-semibold text-[#78716C]"> This is sathya react</h2>
            
            <h2 className="m-2 p-2 font-bold text-[#3A1D0B] mb-4 mt-4"><UserClass  name={"First"} location={"Germany"}/></h2>
            
          
        </div>
    );
    }
}
export default About;