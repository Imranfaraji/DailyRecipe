import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '../../assets/ThemeContext/TemeProvider';
import JournalCard from './JournalCard';

const Journal = () => {
    const {theme}=useContext(ThemeContext)
    const [journal ,setJournal]=useState([])
    useEffect(()=>{
          fetch('./journal.json')
          .then(res=>res.json())
          .then(data=>setJournal(data))
    },[setJournal])

    


    return (
        <div className={`w-full py-10 ${theme==='dark'?'bg-gray-800 text-white':'bg-red-50'}`}>

            <div className='w-full md:w-11/12 md:mx-auto px-2 md:px-0'>

            <div className='text-start md:text-center'>
                <h1 className={`text-2xl md:text-4xl ${theme==='dark'?' text-white':'text-red-600 '} font-bold`}>Our Journal</h1> 
                <p className='text-sm font-bold mt-2'>
                    Discover stories, tips, and the joy of cookink from our daily journey of culinary creativity.
                </p>
            </div>

            <div className='flex items-center justify-between gap-2 mt-10 flex-col md:flex-row'>
                {
                    journal.map(jour=><JournalCard key={jour.id} jour={jour}></JournalCard>)
                }
            </div>

            </div>
            
        </div>
    );
};

export default Journal;