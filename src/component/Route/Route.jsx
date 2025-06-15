import {
    createBrowserRouter,
    
  } from "react-router";
import Root from "../Root/Root";
import Home from "../../pages/Home/Home";
import Login from "../../pages/Login/Login";
import SignUp from "../../pages/Registation/SignUp";
import AllRecipe from "../../pages/AllRecipe/AllRecipe";
import AddRecipe from "../../pages/AddRecipe/AddRecipe";
import MyRecipe from "../../pages/MyRecipe/MyRecipe";
import PrivetRouter from "./PrivetRouter";
import ResetPass from "../../pages/ResetPass/ResetPass";
import Error from "../ErrorElement/Error";

 export const router = createBrowserRouter([
    {
      path: "/",
      element: <Root></Root>,
      errorElement:<Error></Error>,
      children:[
        {
          index:true,
           Component:Home
        },

        {path:'/login',Component:Login},

        {path:'/registation',Component:SignUp},

        {
          path:'/allrecipe',
          Component:AllRecipe
        },
        {
          path:'/addrecipe',
          element:<PrivetRouter><AddRecipe></AddRecipe></PrivetRouter>
        },
        {
          path:'myrecipe',
           element:<PrivetRouter><MyRecipe></MyRecipe></PrivetRouter>
        },
        {
          path:'/resetpass',
          Component:ResetPass
        }
      ]
    },
  ]);