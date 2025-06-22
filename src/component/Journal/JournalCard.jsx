import React, { useContext } from 'react';
import { ThemeContext } from '../../assets/ThemeContext/TemeProvider';
import { Slide } from 'react-awesome-reveal';

const JournalCard = ({jour}) => {
    const {theme}=useContext(ThemeContext)
    return (
        <Slide direction='right' delay={800} triggerOnce>
          <div className={`card md:w-96 w-full ${theme==='dark'?'bg-gray-600 text-white':'bg-gray-50'}  shadow-sm`}>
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
        </Slide>
    );
};

export default JournalCard;