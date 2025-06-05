import React, { useContext } from 'react';
import { AuthContext } from '../../assets/Context/AuthContext';
import { Navigate } from 'react-router';

const PrivetRouter = ({children}) => {
    const [user,loading]=useContext(AuthContext)
   if(loading){
    return <span className="loading loading-bars loading-xl"></span>
   }
   if(!user){
    return <Navigate to='/login'></Navigate>
   }
   return children
};

export default PrivetRouter;