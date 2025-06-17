import React, { useContext, useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { ThemeContext } from '../../assets/ThemeContext/TemeProvider';
import Recipe from './Recipe';

const AllRecipe = () => {
    const recipesData=useLoaderData()
    const {theme}=useContext(ThemeContext)
    const [selectedCuisine,setSelectedCuisine]=useState('All')
    const [filteredRecipe,setFilteredRecipe]=useState(recipesData)

    const cuisineTupes=['All', ...new Set(recipesData.map(r=>r.cuisine))]

    useEffect(()=>{
         if(selectedCuisine==='All'){
            setFilteredRecipe(recipesData)
         }else{
            setFilteredRecipe(recipesData.filter(recipe=>recipe.cuisine===selectedCuisine))
         }
    },[selectedCuisine,recipesData])
    
    return (
        <div className={`w-full py-10 ${theme==='dark'?"bg-gray-800 text-white":"bg-red-50"}`}>

            <title>All recipe</title>

            <div className='w-full md:w-11/12 md:mx-auto px-2 md:px-0'>
                   <div className='text-start md:text-center'>
                    <h1 className={`text-4xl font-bold ${theme==='dark'?"text-white":"text-red-600"} `}>
                        
                        Explore All Recipes
                    </h1>
                    <p className='text-sm font-bold mt-2 '>
                        

                        Discover a wide varity of delicious dishes shared by our community.
                    </p>
                   </div>

                   <div className='mt-6 flex justify-center '>
                    <select 
                    value={selectedCuisine}
                    onChange={(e)=>setSelectedCuisine(e.target.value)}
                    className='px-4 py-2 rounded-lg bg-white text-gray-950 border '
                    >
                        {
                            cuisineTupes.map(type=>(
                            <option key={type} value={type}>
                               {type}
                            </option>
                        ))
                        }
                    </select>

                   </div>

                   <div className='grid md:grid-cols-2 lg:grid-cols-4 grid-cols-1 items-center justify-center gap-2 mt-10'>

                    {
                        filteredRecipe.map(recipe=><Recipe recipe={recipe} key={recipe._id}></Recipe>)
                    }

                   </div>
            </div>
            
        </div>
    );
};

export default AllRecipe;