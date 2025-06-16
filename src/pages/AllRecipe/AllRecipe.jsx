import React, { useContext } from 'react';
import { useLoaderData } from 'react-router';
import { ThemeContext } from '../../assets/ThemeContext/TemeProvider';
import Recipe from './Recipe';

const AllRecipe = () => {
    const recipesData=useLoaderData()
    const {theme}=useContext(ThemeContext)
    
    return (
        <div className={`w-full py-10 ${theme==='dark'?"bg-gray-800":"bg-red-50"}`}>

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

                   <div className='grid md:grid-cols-2 lg:grid-cols-4 grid-cols-1 items-center justify-center gap-2 mt-10'>

                    {
                        recipesData.map(recipe=><Recipe recipe={recipe} key={recipe._id}></Recipe>)
                    }

                   </div>
            </div>
            
        </div>
    );
};

export default AllRecipe;