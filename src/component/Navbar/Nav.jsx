import React, { useContext, useState } from "react";
import { AuthContext } from "../../assets/Context/AuthContext";
import { Link, NavLink } from "react-router";

import { IoMdMenu } from "react-icons/io";


const Nav = () => {

  const user=useContext(AuthContext)
  
  console.log(user.name)
  return (
    <div className="w-full bg-gray-900   shadow-sm">
        <nav className="flex items-center justify-between md:w-11/12 w-full px-1 md:px-0  mx-auto">
    <div className="navbar ">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0}  role="button" className="btn btn-ghost lg:hidden">
            
               <IoMdMenu  className="bg-white w-10 h-10 rounded-lg " />
          

          </div>
          <ul
            tabIndex={0}
            className=" flex justify-center gap-2 flex-col dropdown-content !bg-white dark:!bg-white z-50 rounded-box  mt-3 w-52 p-2 shadow"
          >
            
            
             <NavLink className={({isActive})=>
          isActive?"bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl":"text-sm font-bold italic"} to={'/'}>Home</NavLink>
          <NavLink className={({isActive})=>
          isActive?"bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl":"text-sm font-bold italic"} to={'/allrecipe'}>All-Recipe</NavLink>
          <NavLink className={({isActive})=>
          isActive?"bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl":"text-sm font-bold italic"} to={'/addrecipe'}>Add-Racipe</NavLink>
          <NavLink className={({isActive})=>
          isActive?"bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl":"text-sm font-bold italic"} to={'/myrecipe'}>My-Recipe</NavLink>
          </ul>
        </div>
        <Link to={'/'} className="flex items-center justify-center gap-2" >
        <img className="h-15 w-15 rounded-full" src="https://i.ibb.co/G39Jvx7g/Untitled-design.png" alt="" />
        <h1 className="font-extrabold text-white italic text-2xl hidden md:flex">Daily Recipe</h1>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className=" text-white space-x-2">
          <NavLink className={({isActive})=>
          isActive?"bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl":"text-sm font-bold italic"} to={'/'}>Home</NavLink>
          <NavLink className={({isActive})=>
          isActive?"bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl":"text-sm font-bold italic"} to={'/allrecipe'}>All-Recipe</NavLink>
          <NavLink className={({isActive})=>
          isActive?"bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl":"text-sm font-bold italic"} to={'/addrecipe'}>Add-Racipe</NavLink>
          <NavLink className={({isActive})=>
          isActive?"bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl":"text-sm font-bold italic"} to={'/myrecipe'}>My-Recipe</NavLink>
          
        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn">Button</a>
      </div>
    </div>
        </nav>

    </div>
  );
};

export default Nav;
