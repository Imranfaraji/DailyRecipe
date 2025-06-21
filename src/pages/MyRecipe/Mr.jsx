import React, { useContext } from "react";
import { MdDelete, MdEdit } from "react-icons/md";
import { toast } from "react-toastify";
import { AuthContext } from "../../assets/Context/AuthContext";
import { useNavigate } from "react-router";

const Mr = ({ mr }) => {
  const {myRecipe,setMyRecipe}=useContext(AuthContext)
  const navigate=useNavigate()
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

   const handleUpdate=e=>{
    e.preventDefault()

    const form=e.target;
     const title=form.title.value;
    const image=form.image.value;
    const ingredients=form.ingredients.value.split(",");
    const instructions =form.instructions.value;
    const cuisine=form.cuisine.value;
    const prepTime=parseInt(form.preparationTime.value)
    const category=form.categories.value

    const updatRecipe={
      image,title,ingredients,instructions,cuisine,prepTime,category,
      
    }
    
    

    fetch(`https://recipe-book-app-server-fawn.vercel.app/recipes/${_id}`,{
      method:"PUT",
      headers:{
        'content-type':"application/json",
        
      },
      body:JSON.stringify(updatRecipe)
    }).then(res=>res.json())
    .then(data=>{
      if(data.modifiedCount){
        toast.success('recipe update successfully!')
        document.getElementById('my_modal_3').close()
        navigate('/myrecipe')
        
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

            <button onClick={()=>document.getElementById('my_modal_3').showModal()} className="btn bg-red-600 text-white border-none">
                <MdEdit size={30} />

            </button>
            
            <button onClick={handleDelete} className="btn bg-red-600 text-white border-none">
                <MdDelete size={30}/>

            </button>
            
          </div>
        </div>
      </div>

          {/* You can open the modal using document.getElementById('ID').showModal() method */}

<dialog id="my_modal_3" className="modal">
  <div className="modal-box">
    <form method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
    </form>

    
    
         <form  onSubmit={handleUpdate} className="space-y-4">
               <label className="label" htmlFor="Photo URL">Photo URL</label>
               <input
               type="text" 
               name="image"
               placeholder="Photo URL"
               className="w-full input input-bordered"
               defaultValue={image}
               />
               
               <label className="label" htmlFor="title">Title</label>
               <input
               type="text" 
               name="title"
               placeholder="Title"
               className="w-full input input-bordered"
               defaultValue={title}
               />

               <label className="label" >Ingredients </label>
               <textarea
                name="ingredients"
                placeholder="Ingredients" 
                className="w-full  input-bordered"
                defaultValue={ingredients}
               
               ></textarea>

               <label className="label" >Instructions</label>
               <textarea
                name="instructions"
                placeholder="Cooking Instructions" 
                className="w-full  input-bordered"
                defaultValue={instructions}
               
               ></textarea>

               <label className="label" htmlFor="Cuisine">Cuisine Type</label>
               <select 
               name="cuisine" 
               className="w-full input input-bordered"
               defaultValue={cuisine}
               
               >
                <option value="" >{cuisine}</option>
                <option >Italian</option>
                <option >Mexican</option>
                
                <option >Indian</option>
                <option >Chinese</option>

                <option >Others</option>

               </select>

               <label className="label" htmlFor="Preparation">Preparation Time</label>
               <input
               type="number" 
               name="preparationTime"
               placeholder="Preparation Time"
               className="w-full input input-bordered"
               defaultValue={prepTime}
               />

               <label className="label" htmlFor="Catagory">Category</label>
               <div>
                {["Breakfast","Lunch","Dinner","Dessert","Vegan"].map(cat=><label key={cat} className="flex items-center gap-2">
                      <input type="radio" name="categories"  defaultValue={cat}/>
                      {cat}
                </label>)}
               </div>

               <button type="submit" className="btn border-none w-full mt-4 bg-red-600 text-white text-sm font-bold">Update Recipe</button>

          </form>


  </div>
</dialog>

    </div>
  );
};

export default Mr;
