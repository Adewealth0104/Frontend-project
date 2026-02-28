import React from 'react'

const Button = ({ type, text, className ,onClick,disabled, value}) => {
  return (
    <div className="">
        <button 
        type={type} 
        onClick={onClick}
        disabled = {disabled}
        className={`py-2 px-4 rounded-md focus:outline-none ${disabled ? "bg-[#2e76d4] bg-opacity-55" :"bg-[#2e76d4]"} ${className}`}
       
        >{text}</button>
    </div>
  )
}

export default Button