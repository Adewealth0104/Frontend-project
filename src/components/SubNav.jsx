import React from 'react'
import InputComponent from './InputComponent'
import { subNavs } from '../data/allDatas'
import { SubNavCard } from './Navbar'

const SubNav = () => {
  return (
    <div className='flex gap-8 text-[#979fac] text-sm pt-4'>
            <div className='w-[30%]'>
           <InputComponent placeholder="Search for apartments,hostels"/>
            </div>
            <div className='flex justify-evenly w-[70%]'>
                
       {subNavs.map((eachSub,id)=>(
        <SubNavCard
        key ={id}
        {...eachSub}
        />
       ))}
       </div>
      </div>
  )
}

export default SubNav