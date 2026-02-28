import React, { useContext, useState } from 'react'


import InputComponent from '../components/InputComponent'
import Button from '../components/Button'
import Background from '../layout/Background'
import { GlobalContext } from '../context/Globalcontext'
import { Link, useNavigate } from 'react-router-dom'

const SignUp = () => {
  const { form, handleInputChange } = useContext(GlobalContext);
const navigate =useNavigate();
  const handleSubmit =(e)=>{
    e.preventDefault();
     if (!form.email || !form.password || !form.Fname ||!form.Lname ||!form.phone ) 
      {
    alert("All fields must be filled");
    return;
    }
    navigate("/otp");

  }

  return (
    <>
      <Background>
     

        <div className="grid place-items-center min-h-screen py-20">
        <div className='px-16 bg-white rounded-lg mx-auto'>
          <h1 className='text-center font-semibold text-3xl pb-12 pt-2'
          style={{ textShadow: '2px 2px 5px rgba(0,0,0,0.4)' }}>Get Started</h1>
        <form action="" className='w-[350px] mx-auto' onSubmit={handleSubmit}>
            
        <InputComponent
        type="text"
     placeholder="First name"
        name="Fname"
        // label= "First name"
           value={form.Fname}
           onChange={handleInputChange}
       
             />
             <InputComponent
        type="text"
        placeholder="Last name"
        name="Lname"
                // label= "Last name"
                 value={form.Lname}
           onChange={handleInputChange}
             />
             <InputComponent
        type="tel"
        placeholder="Phone number"
        name="phone"
                    // label= "Phone number"
                     value={form.phone}
           onChange={handleInputChange}
             />
             <InputComponent
        type="email"
        placeholder="Email address"
            name="email"
                // label= "Email address"
                 value={form.email}
           onChange={handleInputChange}
             />
             <InputComponent
        type="password"
        placeholder="Password"
            name="password"
                    // label= "Password"
                     value={form.password}
           onChange={handleInputChange}
             />
             <Button type="submit" className="my-4 w-full text-white" text="Create Account" />
             <p className='text-center pb-8'>Already have an Account? <Link to ='/login' className='text-[#347ad5]'>Log in</Link></p>
             </form>
            </div>
            </div>
      </Background>
    </>
  )
}

export default SignUp