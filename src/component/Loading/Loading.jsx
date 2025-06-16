import React from 'react';

const Loading = () => {
    return (
        <div className='w-full min-h-screen flex items-center justify-center bg-red-100'>
            <span className="loading loading-dots loading-lg"></span>
        </div>
    );
};

export default Loading;