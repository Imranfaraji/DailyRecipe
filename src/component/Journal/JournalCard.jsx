import React, { useContext } from 'react';
import { ThemeContext } from '../../assets/ThemeContext/TemeProvider';

const JournalCard = ({jour}) => {
    const {theme}=useContext(ThemeContext)
    return (
        <div className={`card md:w-96 w-full ${theme==='dark'?'bg-gray-600 text-white':'bg-base-100'}  shadow-sm`}>
  <figure>
    <img className='w-full md:h-60 h-72'
      src={jour.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {jour.category}
      <div className="badge badge-secondary">{jour.tag}</div>
    </h2>
    <p>{jour.title}</p>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">{jour.comments}</div>
      <div className="badge badge-outline">{jour.reading_time}</div>
    </div>
  </div>
</div>
    );
};

export default JournalCard;