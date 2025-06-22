import React, { useContext } from 'react';
import { ThemeContext } from '../../assets/ThemeContext/TemeProvider';
import TopRecipe from './TopRecipe';
import { Link } from 'react-router';

const TopRecipes = ({topRecipes}) => {
    const {theme}=useContext(ThemeContext)
    return (
         <div className={`w-full py-10  ${theme==='dark'?'bg-gray-800 text-white':'bg-red-100'}`}>

            <div className='w-full md:w-11/12 md:mx-auto px-2 md:px-0'>

            <div className='text-start md:text-center'>
                <h1 className={`text-2xl md:text-4xl ${theme==='dark'?' text-white':'text-red-600 '} font-bold`}>Top Recipes</h1> 
                <p className='text-sm font-bold mt-2'>
                    Discover the most popular recipes loved by our community. Try them out and get insired!
                </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 grid-cols-1 items-center justify-center gap-2 mt-10'>
            
                                {
                                    topRecipes.map(recipe=><TopRecipe key={recipe._id} recipe={recipe}></TopRecipe>)
                                }
            
                               </div>

            

            </div>

            <div className='w-full text-center'>
                <Link className='btn mt-4 bg-red-600 texy-sm font-bold border-none text-white' to={'/allrecipe'}>View All</Link>

            </div>
            
        </div>
    
    );
};

export default TopRecipes;