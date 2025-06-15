import React from 'react';
import Banner from '../../component/Banner/Banner';
import Chef from '../../component/Chef/Chef';
import Journal from '../../component/Journal/Journal';
 

const Home = () => {
    return (
        
        <div>

            <title>Daily Recipe</title>
           <Banner></Banner>

          <Chef></Chef> 

          <Journal></Journal>
        </div>
    );
};

export default Home;