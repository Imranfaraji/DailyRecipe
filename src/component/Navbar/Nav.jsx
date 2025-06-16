import React, { useContext, useState } from "react";
import { AuthContext } from "../../assets/Context/AuthContext";
import { Link,  NavLink } from "react-router";

import { IoMdMenu } from "react-icons/io";
import { toast } from "react-toastify";
import { FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from "../../assets/ThemeContext/TemeProvider";


const Nav = () => {
  const [showName,setShowName]=useState(false)
  const {user,handlesignOut} = useContext(AuthContext);
  const{theme,toggleTheme}=useContext(ThemeContext)

  const handeleSignOut=()=>{
    handlesignOut().then(()=>{
      toast.error('signOut successfully')
    })
  }

  console.log(user)

  return (
    <div className="w-full bg-gray-900   shadow-sm">
      <nav className="flex items-center justify-between md:w-11/12 w-full px-1 md:px-0  mx-auto">
        <div className="navbar ">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <IoMdMenu className="bg-white w-8 h-8 md:w-10 md:h-10 rounded-lg " />
              </div>
              <ul
                tabIndex={0}
                className=" flex justify-center gap-2 flex-col dropdown-content !bg-white dark:!bg-white z-50 rounded-box  mt-3 w-52 p-2 shadow"
              >
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl"
                      : "text-sm font-bold italic"
                  }
                  to={"/"}
                >
                  Home
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl"
                      : "text-sm font-bold italic"
                  }
                  to={"/allrecipe"}
                >
                  All-Recipe
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl"
                      : "text-sm font-bold italic"
                  }
                  to={"/addrecipe"}
                >
                  Add-Racipe
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl"
                      : "text-sm font-bold italic"
                  }
                  to={"/myrecipe"}
                >
                  My-Recipe
                </NavLink>

                <NavLink className='mt-10 px-2 '>
                <button onClick={toggleTheme}>
                  {
                    theme==="light"?<FaMoon></FaMoon>
                    :
                    <FaSun></FaSun>
                  }
                </button>
              </NavLink>
              </ul>
            </div>
            <Link to={"/"} className="flex items-center justify-center gap-2">
              <img
                className="md:h-12 md:w-12 w-10 h-10 rounded-full"
                src="https://i.ibb.co/bjhyfDfz/Untitled-design-1.png"
                alt=""
              />
              <h1 className="font-extrabold text-white italic text-2xl hidden md:flex">
                Daily Recipe
              </h1>
            </Link>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className=" text-white  space-x-2">
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl"
                    : "text-sm font-bold italic"
                }
                to={"/"}
              >
                Home
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl"
                    : "text-sm font-bold italic"
                }
                to={"/allrecipe"}
              >
                All-Recipe
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl"
                    : "text-sm font-bold italic"
                }
                to={"/addrecipe"}
              >
                Add-Racipe
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "bg-red-600 text-white text-sm font-bold italic px-4 py-2 rounded-xl"
                    : "text-sm font-bold italic"
                }
                to={"/myrecipe"}
              >
                My-Recipe
              </NavLink>

              <NavLink className='mt-10 px-2 '>
                <button onClick={toggleTheme}>
                  {
                    theme==="light"?<FaMoon></FaMoon>
                    :
                    <FaSun></FaSun>
                  }
                </button>
              </NavLink>
            </ul>
          </div>
          <div className="navbar-end">
            {(user && user.email) ? (
              <div className="space-x-2 flex items-center">
                <div className="avatar">
                  <div onClick={()=>setShowName(!showName)} className="ring-primary ring-offset-base-100 w-10 cursor-pointer h-10 rounded-full ring-2 ring-offset-2">
                    <img src={user.photoURL} />
                  </div>
                </div>
                
              </div>
            ) : (
              <div className="space-x-2 flex items-center">
                <Link className="btn bg-red-500 text-white border-none text-sm font-bold " to={'/login'}>LogIn</Link>
                <Link className="btn bg-red-500 text-white border-none text-sm font-bold " to={'/registation'}>Registration</Link>
              </div>
            )}
          </div>
        </div>

        
      </nav>

     {
      user&& <div className={`bg-white z-50 px-3 rounded-lg shadow  py-5 absolute ${showName?'right-10 -mt-1 ':'-top-96'}`}>

          <h1 className="mb-2 text-sm font-bold">
            {user.displayName}
          </h1>

          <button onClick={handeleSignOut} className="btn bg-red-500 text-white border-none text-sm font-bold ">LogOut</button>

        </div>
     }
    </div>
  );
};

export default Nav;
