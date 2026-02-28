import React from 'react'
import { listings} from '../data/allDatas'
import Listingcards from '../components/Listingcards'
import Navbar from '../components/Navbar'
import SubNav from '../components/SubNav'


const BrowseList = () => {
  return (
    <div>
        <div className='w-full'>
            <Navbar showFavourites={true}/>
       <div className='w-[90%] mx-auto'>
       
     <SubNav/>
      

      <div className='grid grid-cols-4 pt-4 gap-4'>
    {listings.map((eachList,id)=>(
      <Listingcards
       key={id}
       {...eachList}
    />))
      }
      </div>
      </div>
      </div>
    </div>
  )
}

export default BrowseList