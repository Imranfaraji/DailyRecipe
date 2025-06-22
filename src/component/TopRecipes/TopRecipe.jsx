import React, { useContext } from 'react';
import { ThemeContext } from '../../assets/ThemeContext/TemeProvider';
import { Link } from 'react-router';
import { Slide } from 'react-awesome-reveal';

const TopRecipe = ({recipe}) => {
    const {image, title, cuisine, likeCount}=recipe
    const {theme}=useContext(ThemeContext)
    
    return (
        <Slide direction='left' delay={800} triggerOnce>
          <div className={`card ${theme==='dark'?'bg-gray-500 text-white':'bg-base-100'}  shadow-sm`}>
      <figure>
        <img className="w-full md:h-60 h-90"
          src={image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>
          Cuisine Type: {cuisine}
        </p>
        <div className="flex items-center justify-between ">
            <div className="py-1 px-2 border text-sm border-red-500 rounded-2xl">
                <p className="text-sm font-bold">Like: {likeCount} </p>
            </div>
          <Link className="btn text-sm border-none bg-red-500 text-white" to={`/allrecipe/${recipe._id}`}>See Details</Link>
        </div>
      </div>
    </div>
        </Slide>
    );
};

export default TopRecipe;