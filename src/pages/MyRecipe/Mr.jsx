import React, { useContext } from "react";
import { MdDelete, MdEdit } from "react-icons/md";
import { toast } from "react-toastify";
import { AuthContext } from "../../assets/Context/AuthContext";

const Mr = ({ mr }) => {
  const {myRecipe,setMyRecipe}=useContext(AuthContext)
  const {
    cuisine,
    category,
    image,
    ingredients,
    instructions,
    likeCount,
    prepTime,
    title,
    _id,
  } = mr;

   const handleDelete=()=>{
    fetch(`https://recipe-book-app-server-fawn.vercel.app/recipes/${_id}`,{
      method:"DELETE"
    })
    .then(res=>res.json())
    .then(data=>{
      if(data.deletedCount){
        toast.success("Recipe Deleted successfully!")
        const remainingRecipe=myRecipe.filter(myRes=> myRes._id!==_id)
        setMyRecipe(remainingRecipe)
      }
    })
   }


  return (
    <div className={`w-full mt-10`}>
      <div className="w-full md:w-11/12 md:mx-auto px-2 md:px-0">
        <div className="w-full flex md:flex-row flex-col items-center rounded-lg shadow bg-gray-500 text-white justify-center gap-4 ">
          <div className="md:w-3/7 w-full">
            <img className="w-full  h-96 rounded-lg" src={image} alt="" />
          </div>

          <div className="md:flex-1 w-full px-2 py-4 md:px-0 space-y-5">
            <div className="top-0 flex justify-end"></div>
            <div>
              <h1 className="text-lg font-bold mb-2">
                Title: <br /> {title}
              </h1>
              <h1 className="text-lg font-bold">
                {" "}
                Instructions : <br />
                {instructions}
              </h1>
            </div>

            <div>
              <h1 className="text-lg font-bold">Ingredients :</h1>
              <ul className="flex flex-wrap gap-3 items-center ">
                {ingredients.map((ingre, index) => (
                  <li
                    className="text-sm font-bold border border-red-500 px-2 py-1 rounded-2xl"
                    key={index}
                  >
                    {ingre}
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-full border border-dashed border-red-600 mt-4"></div>

            <div className="flex items-center mt-4 gap-5">
              <p className="text-sm font-bold">Cuisine Type : {cuisine}</p>
              <p className="text-sm font-bold"> Catagory Type : {category}</p>
              <p className="text-sm font-bold">
                Prepared Time : {prepTime} mins
              </p>
            </div>
            <h1 className={`font-bold p-2  rounded-lg`}>
                         {likeCount} Peoples interested in this recipe.
                    </h1>
          </div>

          <div className="flex md:flex-col flex-row items-center justify-center gap-1 mb-4 md:mb-0">

            <button className="btn bg-red-600 text-white border-none">
                <MdEdit size={30} />

            </button>
            
            <button onClick={handleDelete} className="btn bg-red-600 text-white border-none">
                <MdDelete size={30}/>

            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mr;
