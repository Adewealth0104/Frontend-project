import React from 'react'

const CitiesCard = ({image,htext,ptext}) => {
  return (
    
    <div className='rounded-b-lg'>
        <div className='shadow-lg rounded-b-lg'>
            <img src={image} alt=""  className='w-full h-full'/>
            <div className='py-2 border rounded-b-lg px-2'>
                <h2 className='text-bold text-lg pb-4'>{htext}</h2>
                <p className='text-[#a3abb6] text-xs'>{ptext}</p>
            </div>
        </div>

    </div>
    
  )
}

export default CitiesCard