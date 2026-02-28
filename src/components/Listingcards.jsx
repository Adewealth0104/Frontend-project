import React from 'react'

const Listingcards = ({image,type,no,size,location,price}) => {
   return (
    
    <div className='rounded-b-lg'>
        <div className='shadow-lg rounded-b-lg bg-white'>
            <img src={image} alt=""  className='w-full h-full'/>
            <div className='py-4 px-4 text-xs'>
                <div className='flex justify-between'>
                <div className='flex gap-2 text-[#a1a8b4]'>
                <div>{type}</div>
                <div className='w-2 h-2 rounded-full bg-[#a1a8b4] mt-[5px]'></div>
                <div>{no}</div>
                </div>
                <div className='border-2 px-2 rounded-lg border-[#c5f6c1] bg-[#e9fee7] text-[#57d04c]'>Available</div>
                </div>

                <div className='py-4'>{size}</div>
                <div>
                <div className='flex text-[#a1a8b4] gap-2'>
                    
                    <div> Location</div>
                   <div className='w-[1px] h-6 bg-[#a1a8b4]'></div>
                    <div>Price</div>
                </div>
                <div className='flex gap-[20px]' >
                    <div>{location}</div>
                    
                    <div>{price}</div>
                </div>
                </div>
            </div>
        </div>

    </div>
    
  )
}

export default Listingcards