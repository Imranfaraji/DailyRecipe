import React, { useContext, useState } from "react";
import { useLoaderData } from "react-router";
import { ThemeContext } from "../../assets/ThemeContext/TemeProvider";
import { AiOutlineLike } from "react-icons/ai";
import { AuthContext } from "../../assets/Context/AuthContext";
import { toast } from "react-toastify";

const Details = () => {
  const { theme } = useContext(ThemeContext);

  const{user}=useContext(AuthContext)
  const detailsData = useLoaderData();
  const { cuisine,category, email,image,ingredients,instructions,likeCount, prepTime,title,_id } = detailsData;

  const [totalLike,setTotalLike]=useState(likeCount)
  const handleLike=()=>{
    if(user?.email===email){
      toast.warn('You cant not like own recipe')
      return
    }else{
     const likecount=totalLike+1;
     fetch(`https://recipe-book-app-server-fawn.vercel.app/recipes/${_id}`,{
      method:"PATCH",
      headers:{
        'content-type':'application/json'
      },
      body:JSON.stringify({likeCount: likecount})
     })
     .then(res=>res.json())
     .then(data=>{
      if(data.modifiedCount>0){
        setTotalLike(likecount)
        toast.success("Thanks for liked!")
      }
     })
    }
  }
  return (
    <div
      className={`w-full  py-20 ${
        theme === "dark" ? "bg-gray-800 text-white" : "bg-red-50"
      }`}
    >
      <div className="w-full md:w-11/12 md:mx-auto px-2 md:px-0">
        <div className="w-full flex md:flex-row flex-col items-center justify-center gap-2 ">
             <div className="md:w-3/7 w-full">
                <img className="w-full  h-96 rounded-lg" src={image} alt="" />
             </div>

             <div className="md:flex-1 w-full px-2 md:px-0 space-y-5"> 
                <div className="top-0 flex justify-end">
                    <h1 className={`font-bold ${theme==='dark'?'bg-black':'bg-red-200'} p-2  rounded-lg`}>
                         {totalLike} Peoples interested in this recipe.
                    </h1>
                </div>
                  <div>
                    <h1 className="text-lg font-bold mb-2">Title: <br /> {title}</h1>
                  <h1 className="text-lg font-bold"> Instructions : <br />
                    {instructions}</h1>
                  </div>

                  <div>
                    <h1 className="text-lg font-bold">Ingredients :</h1>
                    <ul className="flex gap-3 items-center ">
                        {
                            ingredients.map((ingre,index)=><li className="text-sm font-bold border border-red-500 px-2 py-1 rounded-2xl" key={index}>
                                {ingre}
                            </li>)
                        }
                    </ul>
                  </div>

                  <div className="w-full border border-dashed border-red-600 mt-4"></div>

                  <div className="flex items-center mt-4 gap-5">
                    <p className="text-sm font-bold">Cuisine Type : {cuisine}</p>
                    <p className="text-sm font-bold"> Catagory Type : {category}</p>
                    <p className="text-sm font-bold">Prepared Time : {prepTime} mins</p>
                  </div>

                  <button onClick={handleLike} className="btn hover:bg-red-500 hover:border-none hover:text-white">
                    <AiOutlineLike /> <span>Like</span>
                  </button>

                    
             </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
