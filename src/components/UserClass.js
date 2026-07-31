import {Component} from "react";
import { Await } from "react-router-dom";

class UserClass extends Component{
    constructor(props){
        super(props);
        this.state={
            userInfo:{
                name: "dummy",
                location:"default"

            },
           
        };
        //console.log(this.props.name+"child constructor");
    }
    async componentDidMount(){
        const data=await fetch("https://api.github.com/users/sathya09027");
        const json=await data.json();
        this.setState(
            {
                userInfo:json,

            }
        )
        //console.log(this.props.name+"child component Did Mount");
    }
    componentDidUpdate(){
        console.log("compound Did update called");
    }
    componentWillUnmount(){
        console.log("compund will unmount called");
    }
    render(){
        //console.log(this.props.name+"child render");
        const{count}=this.state;
        return(

        <div className="userClass-card">
            <h1>count:{count}</h1>
           
            <h2>name:{this.state.userInfo.name}</h2>
            <h3>location:{this.state.userInfo.location}</h3>
            <h3>contact:@Sathya</h3>
        </div>
        );
    }
}
export default UserClass;