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
import Loading from "../Loading/Loading";
import Details from "../../pages/AllRecipe/Details";


 export const router = createBrowserRouter([
    {
      path: "/",
      element: <Root></Root>,
      errorElement:<Error></Error>,
      children:[
        {
          index:true,
          loader:()=>fetch('https://recipe-book-app-server-fawn.vercel.app/toprecipe'),
           Component:Home,
           HydrateFallback:Loading
        },

        {path:'/login',Component:Login},

        {path:'/registation',Component:SignUp},

        {
          path:'/allrecipe',
          loader:()=>fetch('https://recipe-book-app-server-fawn.vercel.app/recipes'),
          Component:AllRecipe,
          HydrateFallback:Loading
        },
        {
          path:'/addrecipe',
          element:<PrivetRouter><AddRecipe></AddRecipe></PrivetRouter>
        },
        {
          path:'myrecipe',
          loader:()=>fetch('https://recipe-book-app-server-fawn.vercel.app/recipes'),
           element:<PrivetRouter><MyRecipe></MyRecipe></PrivetRouter>,
           HydrateFallback:Loading
        },
        {
          path:'/resetpass',
          Component:ResetPass
        },
        {
          path:'/allrecipe/:id',
          loader:({params})=>fetch(`https://recipe-book-app-server-fawn.vercel.app/recipes/${params.id}`),
          element:<PrivetRouter><Details></Details></PrivetRouter>,
          HydrateFallback:Loading
        }
      ]
    },
  ]);