import React from 'react';
import Banner from '../../component/Banner/Banner';
import Chef from '../../component/Chef/Chef';
import Journal from '../../component/Journal/Journal';
import { useLoaderData } from 'react-router';
import TopRecipes from '../../component/TopRecipes/TopRecipes';
 

const Home = () => {
    const topRecipes=useLoaderData()
    return (
        
        <div>

            <title>Daily Recipe</title>
           <Banner></Banner>

          <Chef></Chef> 

          <TopRecipes topRecipes={topRecipes}></TopRecipes>

          <Journal></Journal>
        </div>
    );
};

export default Home;