import React, { useContext, useEffect, } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../assets/Context/AuthContext';
import Empty from './Empty';
import Mr from './Mr';

const MyRecipe = () => {
    const allRecipes=useLoaderData()
    const {user,myRecipe,setMyRecipe}=useContext(AuthContext)

    
     useEffect(()=>{
        const myrecipe=allRecipes.filter(allrecipe=> allrecipe.email===user?.email)
          setMyRecipe(myrecipe)
     },[allRecipes,setMyRecipe,user])
    
   
    
    return (
        <div className='w-full bg-red-50 px-2 py-20 md:px-0'>

            <title>My Recipe</title>
            <div className='w-full md:w-11/12 md:mx-auto'>
                <div className='text-start md:text-center'>
                <h1 className={`text-2xl md:text-4xl text-red-600 font-bold`}>My Recipes</h1> 
                <p className='text-sm font-bold mt-2'>
                    
                    explore all the delicious dishes you've shared with the world.
                </p>
            </div>
               

               <div className='mt-10'>
                {
                    (myRecipe.length===0)
                    ?
                    <Empty></Empty>
                    :
                    <div className=''>
                        {
                            myRecipe.map(mr=><Mr key={mr._id} mr={mr}></Mr>)
                        }

                    </div>
                }
               </div>

            </div>
            
        </div>
    );
};

export default MyRecipe;