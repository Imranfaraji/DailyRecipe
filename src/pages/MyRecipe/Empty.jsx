import React from 'react';
import { Link } from 'react-router';

const Empty = () => {
    return (
        <div className='w-full  '>
            <div className='w-9-12 space-y-4 rounded-2xl shadow-2xl mx-auto py-20 bg-gray-200 text-center '>

                <h1 className='text-3xl font-bold text-red-600  '> You haven't added any recipe yet.</h1>
                <Link className='btn bg-red-600 border-none text-sm font-bold text-white' to={'/addrecipe'}>Add Recipe</Link>

            </div>
            
        </div>
    );
};

export default Empty;