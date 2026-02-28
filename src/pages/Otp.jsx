import React, { useContext, useState } from 'react'
import Background from '../layout/Background'
import Button from '../components/Button'
import { OtpInput } from '../components/InputComponent'
import { GlobalContext } from '../context/Globalcontext'
import { useNavigate } from 'react-router-dom'

const Otp = () => {
  const { form, login } = useContext(GlobalContext);
 const displayEmail = form.email

 const navigate = useNavigate();
// console.log("form:", form);
// console.log("displayEmail:", displayEmail);

const [showModal, setShowModal] = useState(false)
const handleVerifySubmit = (e) => {
  e.preventDefault(); 
  setShowModal(true);
};

const handleOnClick = () => {
  login({
    email: form.email,
  }); 

  setShowModal(false);
  navigate("/");
};

  return (
  
   <>
       <Background>
        
           <div className='h-[100vh] flex items-center'>
           <div className='w-[500px] bg-white rounded-lg mx-auto pt-8 shadow-lg px-12'>
           <form className='h-[350px] mx-auto' onSubmit={handleVerifySubmit}>
               <h1 className='font-bold text-center text-2xl pb-4'>Verify your email</h1>
            
           <p className='text-center pb-4'>Enter 4-digit code sent to <strong>{displayEmail}</strong></p>
           
            <div className='text-center'>
            <OtpInput/>
            <OtpInput/>
            <OtpInput/>
            <OtpInput/>
            <OtpInput/>
            <OtpInput/>
            </div>
           <p className='text-center pb-8'>code expired in 00:50 </p>
            <Button text="Verify" className='w-full' type="submit"/>
            <p className='text-center'>Didn't receive the code? <span className='text-blue-600 cursor-pointer'>Resend OTP</span></p>
           </form>
       </div>
       </div>
       </Background>
       
        {showModal && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
    <div className="bg-white rounded-xl shadow-xl w-[90%] max-w-sm p-6 text-center relative">
    
     

      <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-4">
        <span className="text-white text-2xl">✓</span>
      </div>

      <h2 className="text-lg font-semibold mb-4">
        Account creation was <br/>successful
      </h2>

      <Button
        type="button"
        onClick={handleOnClick}
        className="w-full bg-blue-600 text-white py-2 rounded-lg"
        text= ' Continue to log in'
      />
       
      

    </div>
  </div>
)}

    </>
  )
}

export default Otp