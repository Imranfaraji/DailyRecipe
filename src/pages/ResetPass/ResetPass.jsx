import React, { useContext } from "react";
import { AuthContext } from "../../assets/Context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const ResetPass = () => {
  const { email,handleResetPassword } = useContext(AuthContext);
  const navigate=useNavigate()
  const handleResetPass = (e) => {
    e.preventDefault();
    const email=e.target.email.value
    handleResetPassword(email).then(()=>{
        toast.success("Please check yor email for reset password!")
        navigate('/login')
    }).then(error=>{
        toast.warning(error.message)

    })
  };
  return (
    <div className="w-full bg-red-100 min-h-screen text-center flex  flex-col items-center justify-center space-y-5">
      <h1 className="text-red-600 font-bold text-2xl">Reset Password</h1>
      <form onSubmit={handleResetPass} className="space-y-5">
        <input
          className="input text-red-600 text-sm font-bold"
          type="email"
          name="email"
          value={email}
        />
        <button className="btn border-none text-sm font-bold bg-red-500 text-white">
          Reset
        </button>
      </form>
    </div>
  );
};

export default ResetPass;
