import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile} from 'firebase/auth';
import { auth } from "../../firebase/firebase.init";



const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [myRecipe,setMyRecipe]=useState([])

  const [email,setEmail]=useState('')

  const handleLoginWithEmailPass=(email,password)=>{
    setLoading(true)
    return signInWithEmailAndPassword(auth,email,password)
  }

  const createUserWithGoogle=()=>{
    setLoading(true)
        const Provider=new GoogleAuthProvider
        return signInWithPopup(auth,Provider);
    }

    const createUser=(email,password)=>{
      setLoading(true)
      return createUserWithEmailAndPassword(auth,email,password)
    }

    const UpdateUserProfile=(name,photoURL)=>{
        return updateProfile(auth.currentUser,{
            displayName:name,
            photoURL:photoURL
        })
    }

    const handleResetPassword=(email)=>{
      setLoading(true)
      return sendPasswordResetEmail(auth,email)
    }

    const handlesignOut=()=>{
      return signOut(auth)
    }

  useEffect(() => {
    const unSubscribe = onAuthStateChanged (auth, (CurrentUser) => {
      setUser(CurrentUser);
      setLoading(false);
    });
    return () => {
      unSubscribe();
    };
  }, []);

  const userInfo = {
    user,
    loading,
    createUserWithGoogle,
    handlesignOut,
    handleLoginWithEmailPass,
    email,
    setEmail,
    handleResetPassword,
    createUser,
    UpdateUserProfile,
    setMyRecipe,
    myRecipe
  };

  return (
    <AuthContext.Provider value={userInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
