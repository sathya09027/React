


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
        <div>
            <h1> About </h1>
            <h2> This is sathya react</h2>
            
            <UserClass name={"First"} location={"Germany"}/>
          
        </div>
    );
    }
}
export default About;