import React, {lazy,Suspense,useContext, useState} from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import { createBrowserRouter,RouterProvider,Outlet } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./components/Error";
import RestaurantMenu from "./components/RestaurantMenu";
import UserContext from "./utils/UserContext";


//import Grocery from "./components/Grocery";









/**
 * Body Component
 */


/**
 * App Layout
 */
const Grocery=lazy(()=>import("./components/Grocery"));
const AppLayout = () => {
  const{loggedInUser}=useContext(UserContext);
  const [user,setUser]=useState("sathya");
  return (
    <UserContext.Provider value={{loggedInUser:user,setUser}}  >
    <div className="app">
      
     <Header/>
    <Outlet />
    </div>
    </UserContext.Provider>
    
    
  );
};
const appRouter= createBrowserRouter([
  {
    path:"/",
    element:<AppLayout/>,
    children:[
    {
      path:"/",
      element:<Body/>,
    },
    {
    path:"/About",
    element:<About />,
    },
    {
    path:"/Contact",
    element:<Contact />,
    },
    {
    path:"/Grocery",
    element:<Suspense fallback={<h1>Loading....</h1>}><Grocery /></Suspense>,
    },
    {
      path:"/restaurants/:resId",
      element:<RestaurantMenu />,

    },
    ],
    errorElement:<Error />,
  },
  
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);