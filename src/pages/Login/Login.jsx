import React, { useContext, useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../assets/Context/AuthContext";

const Login = () => {
  const [showPass,setShowPass]=useState(false)
  const {createUserWithGoogle}=useContext(AuthContext)
  const [error,setError]=useState('')
  const navigate=useNavigate()
  const location=useLocation()




  const handleUserWithGoogle=()=>{
    createUserWithGoogle().then(result=>{
      console.log(result.user)
       navigate(location?.state|| "/");
      
    }).catch(error=>{
      setError(error.message)
    })
  }
  return (
    <div className="w-full  bg-red-100">
      <div className="md:w-[60%] py-20 md:mx-auto w-full flex items-center justify-center">
        <div className="hidden lg:flex bg-[url('https://i.ibb.co/h1x6sGV9/victoria-shes-UC0-HZd-Uit-WY-unsplash.jpg')] w-1/2 h-[500px] rounded-l-2xl bg-cover bg-center bg-norepeat"></div>

        <div className="lg:w-1/2 w-11/12 p-2 bg-gray-900 h-[500px] rounded-2xl lg:rounded-none lg:rounded-r-2xl">
          <div className="w-full text-center py-5">
            <h1 className="text-2xl font-extrabold text-white">LogIn Now!</h1>
          </div>
          <form className=" flex flex-col gap-3 text-white ">
            <label className=" text-sm font-bold text-white">Email</label>
            <input type="email" className="input text-red-600 text-sm font-medium w-full" placeholder="Email" />
            <div className="relative">
              <label className="text-sm font-bold text-white">Password</label>
            <input type={
              showPass?"text":"password"
            } className="input text-red-600 text-sm font-medium w-full" placeholder="Password" />

            <div onClick={()=>setShowPass(!showPass)} className="absolute z-50 text-lg text-black p-2 cursor-pointer bg right-2 top-7 ">
              {
                showPass?<FaRegEyeSlash />: <FaRegEye />
              }

              </div>
            </div>
            
            <div>
              <a className="link text-sm font-bold link-hover">Forgot password?</a>
              
            </div>
            <button className="btn bg-red-500 text-white border-none w-full mt-4">Login</button>
          </form>
          <div className="py-3 text-center">
            <h1 className="text-xl text-white text-bold">
              -OR-
            </h1>
          </div>
          <button onClick={handleUserWithGoogle} className="btn bg-white w-full text-black border-[#e5e5e5]">
  <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
  Login with Google
</button>

<p className="text-white mt-3">Don't have an aacount? <Link className="text-blue-400 underline" to={'/registation'}>Registration</Link></p>

        </div>
      </div>
    </div>
  );
};

export default Login;
