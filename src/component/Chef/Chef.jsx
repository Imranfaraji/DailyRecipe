import React, { useContext } from 'react';
import { ThemeContext } from '../../assets/ThemeContext/TemeProvider';
import { Link } from 'react-router';
import { Slide } from 'react-awesome-reveal';


const Chef = () => {
    const {theme}=useContext(ThemeContext)
    return (
        <div className={`w-full py-10 ${theme==="dark"?"bg-gray-700":"bg-gray-50"}`}>
            <div className='md:w-11/12 md:mx-auto w-full px-2 md:px-0 flex flex-col md:flex-row items-center justify-between gap-2'>
                  
                 
                    <div className='relative h-[450px] md:h-96 md:w-[48%] w-full rounded-2xl'>

                  <div className='w-full h-full bg-[url("https://i.ibb.co/Pvwp7Fpq/pexels-anntarazevich-6937476.jpg")] bg-cover bg-center bg-no-repeat rounded-2xl'>

                  </div>

                  <div className='absolute inset-0 bg-black opacity-20 rounded-2xl'></div>

                  <div className='absolute inset-0 w-1/2 px-2 py-10 space-y-2 text-white '>

                    <h1 className='font-bold text-2xl'>Learn Form the best and create culinary magic at home.</h1>

                    <p className='text-sm font-bold'>
                        Master chef-level-skills with step-by-step guidance and bring gourmet flavors to your kitchen.
                    </p>

                    <Link className='btn bg-red-500 border-none text-sm text-white font-bold' to={'/allrecipe'}>Viwe More</Link>

                  </div>

                  </div>
                  

                 

                {/* right div */}
                  <div className='w-full relative  md:w-[48%] h-[450px] md:h-96 bg-gradient-to-br from-red-100 to-gray-300 rounded-2xl'>

                    

                    <div className='absolute inset-0 z-50 w-1/2 px-2 py-10 space-y-2  '>

                    <h1 className='font-bold text-2xl'>
                      Add flavor, flair, and a touch of creativity to your meals.
                    </h1>

                    <p className='text-sm font-bold'>
                       

                        Discover the joy of transfoming everyday meals into flavorful, eye-catching creations.
                    </p>

                    <Link className='btn bg-red-500 border-none text-sm text-white font-bold' to={'/allrecipe'}>Viwe More</Link>

                  </div>

                    

                    <img className='absolute h-80 w-80 lg:w-90 lg:h-90 bottom-0 right-0' src="https://i.ibb.co/TxJDQ659/IMG-20250613-215234-removebg-preview.png" alt="" />

                  </div>

            </div>
        </div>
    );
};

export default Chef;