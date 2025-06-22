import React, { useContext } from "react";
import { AuthContext } from "../../assets/Context/AuthContext";
import { toast } from "react-toastify";

const AddRecipe = () => {
  const {user}=useContext(AuthContext)


  const handleAddRecipe=(e)=>{
    
    e.preventDefault()

    const form=e.target;
    const title=form.title.value;
    const image=form.image.value;
    const ingredients=form.ingredients.value.split(",");
    const instructions =form.instructions.value;
    const cuisine=form.cuisine.value;
    const prepTime=parseInt(form.preparationTime.value)
    const category=form.categories.value

    const newRecipe={
      image,title,ingredients,instructions,cuisine,prepTime,category,
      likeCount:0,
      email:user?.email
    }

    fetch('https://recipe-book-app-server-fawn.vercel.app/recipes',{
      method:"Post",
      headers:{
        "content-type":"application/json"
      },
      body:JSON.stringify(newRecipe)
    })
    .then(res=>res.json())
    .then(data=>{
      if(data. insertedId){
        toast.success("Recipe Added Successfully!")
        e.target.reset()
      }
    })
  }
  return (
    <div className="w-full py-10 bg-red-50">
      <title>Add recipe</title>

      <div className="w-full md:w-11/12 px-2 md:ps-0 md:mx-auto">
        <div className="text-start md:text-center">
          <h1 className={`text-2xl md:text-4xl text-red-600 font-bold`}>
            Share Your Signature Recipe
          </h1>
          <p className="text-sm font-bold mt-2">
            Add your delicious creations to the cookbook and inspire others with
            your culinary skills. Fill out form below to get started.
          </p>
        </div>

        <div className="mt-20">
          <form onSubmit={handleAddRecipe} className="space-y-4">
               <label className="label text-lg font-bold" htmlFor="Photo URL">Photo URL</label>
               <input
               type="text" 
               name="image"
               placeholder="Photo URL"
               className="w-full input input-bordered"
               required
               />
               
               <label className="label text-lg font-bold" htmlFor="title">Title</label>
               <input
               type="text" 
               name="title"
               placeholder="Title"
               className="w-full input input-bordered"
               required
               />

               <label className="label text-lg font-bold" htmlFor="Photo URL">Ingredients </label>
               <textarea
                name="ingredients"
                placeholder="Ingredients" 
                className="w-full input input-bordered"
                required
               
               ></textarea>

               <label className="label text-lg font-bold" >Instructions</label>
               <textarea
                name="instructions"
                placeholder="Cooking Instructions" 
                className="w-full input input-bordered"
                required
               
               ></textarea>

               <label className="label text-lg font-bold" htmlFor="Cuisine">Cuisine Type</label>
               <select 
               name="cuisine" 
               className="w-full input input-bordered"
               required
               >
                <option value="">Select Cuisine</option>
                <option >Italian</option>
                <option >Mexican</option>
                
                <option >Indian</option>
                <option >Chinese</option>

                <option >Others</option>

               </select>

               <label className="label text-lg font-bold" htmlFor="Preparation">Preparation Time</label>
               <input
               type="number" 
               name="preparationTime"
               placeholder="Preparation Time"
               className="w-full input input-bordered"
               required
               />

               <label className="label text-lg font-bold" htmlFor="Catagory">Category</label>
               <div>
                {["Breakfast","Lunch","Dinner","Dessert","Vegan"].map(cat=><label key={cat} className="flex items-center gap-2">
                      <input type="radio" name="categories" required value={cat}/>
                      {cat}
                </label>)}
               </div>

               <button type="submit" className="btn border-none w-full mt-4 bg-red-600 text-white text-sm font-bold">Add Recipe</button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddRecipe;
