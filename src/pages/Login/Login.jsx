import React from "react";

const Login = () => {
  return (
    <div className="w-full  bg-red-100">
      <div className="md:w-[60%] py-20 md:mx-auto w-full flex items-center justify-center">
        <div className="bg-[url('https://i.ibb.co/h1x6sGV9/victoria-shes-UC0-HZd-Uit-WY-unsplash.jpg')] w-1/2 h-[500px] rounded-l-2xl bg-cover bg-center bg-norepeat"></div>

        <div className="w-1/2 bg-gray-900 h-[500px] rounded-r-2xl">
          <div className="w-full text-center py-5">
            <h1 className="text-2xl font-extrabold text-white">LogIn Now!</h1>
          </div>
          <form className="p-2 flex flex-col gap-3 text-white ">
            <label className=" text-sm font-bold text-white">Email</label>
            <input type="email" className="input text-red-600 text-sm font-medium w-full" placeholder="Email" />
            <label className="text-sm font-bold text-white">Password</label>
            <input type="password" className="input text-red-600 text-sm font-medium w-full" placeholder="Password" />
            <div>
              <a className="link text-sm font-bold link-hover">Forgot password?</a>
            </div>
            <button className="btn bg-red-500 text-white w-full mt-4">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
