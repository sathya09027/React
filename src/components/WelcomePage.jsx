import { Welcome_Logo } from "../utils/constants";
import { useNavigate } from "react-router-dom";
const WelcomePage=()=>{
    const navigate=useNavigate();
    return(
    <div className="min-h-screen bg-[#3a1d0b] flex flex-col items-center justify-center text-center px-5 ">
        <h1 className="text-4xl mt-5 font-bold bg-amber-400 p-2 px-4 rounded-lg">🍛 FoodiGo</h1>
        <p className="text-white tracking-wider mt-2 mb-4">Authentic Briyani . Amazing Taste</p>
        <img onClick={()=>navigate("/home")} className="w-full max-w-3xl h-80 rounded-lg cursor-pointer" src={Welcome_Logo} alt="Authentic Taste"/>
        <h2 className="text-white mt-4 font-bold text-3xl">Welcome to FoodiGo</h2>
        <p className="text-amber-100 mt-4">Experience the authentic taste of delicious briyani.</p>
        <button className="text-white mt-4 mb-8 rounded-lg bg-orange-600 hover:bg-orange-700 px-4 py-2 cursor-pointer" onClick={()=>navigate("/home")}>Explore Foodigo → </button>
    </div>

    );
};
export default WelcomePage;