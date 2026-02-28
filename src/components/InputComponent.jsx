import React from 'react'

const InputComponent = ({ label,type, placeholder ,className, name,value, onChange}) => {
  return (
    <>
    <div>
      
        <input 
        type={type}
        placeholder={placeholder} 
        name={name}
        value={value}
       onChange={onChange}
        className={className ? className : "border border-gray-300 rounded-md p-2 w-full mb-8 focus:outline-none focus:border-blue-500"}
        />
        {/* <label htmlFor=""   className={`absolute left-3 top-1 transition-all 
          ${value ? "text-xs text-gray-500 -top-3 pt-4" : " text-gray-400"}
        `} >{label}</label> */}
    </div>
    </>
  )
}

export default InputComponent


export const OtpInput = () => {
  return (

    <input type="text" className='w-12 h-12 border border-[#b0cbee] rounded-lg text-center text-xl mx-1' maxLength={1} />
  )};