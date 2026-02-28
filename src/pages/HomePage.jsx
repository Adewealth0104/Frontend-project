import React, { useContext } from 'react'
import BannerImage from '../assets/images/banner.png'
import Navbar from '../components/Navbar'
import InputComponent from '../components/InputComponent'
import Button from '../components/Button'
import CitiesCard from '../components/CitiesCard'
import {cities, features, listings, locations} from '../data/allDatas'
import Listingcards from '../components/Listingcards'
import Trapezium from '../assets/images/trapezium.svg'
import { GlobalContext } from '../context/Globalcontext'
import Footer from '../components/Footer'
import Pic from '../assets/images/pic.svg'
const HomePage = () => {

   const { form, handleInputChange} = useContext(GlobalContext);
  return (
    <div className="w-full">
      <Navbar showFavourites={false} />

     
      <div
        className="w-full h-[80vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${BannerImage})` }}
      >
       

      
        <div className="text-center text-white px-4 w-full">
          <h1 className="text-6xl font-semibold mb-4"
          style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.6)' }}>
            Find Your Perfect Home
          </h1>

          <p className="py-6 text-2xl"
          style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.6)' }}>
            Discover your ideal living space today
          </p>

          
         <div className="relative w-full max-w-2xl mx-auto">
  <InputComponent
    type="text"
    placeholder="Search location, city, or property..."
    className="w-full py-[12px] text-black pl-5 pr-16 rounded-xl outline-none border border-gray-300"
  name="search"
  value={form.search}
  onChange={handleInputChange}
  
  />

  
  <Button
  type= 'button'
  text=' 🔍'
    className="absolute right-2 top-1/2 -translate-y-1/2 
              rounded-lg w-[5px]
               bg-blue-600 flex items-center justify-center
               text-white z-10"
  />
   
  
</div>
        </div>
      </div>
      <div className='w-[80%] mx-auto space-y-2 my-12'>
        <h1 className='text-3xl font-semibold'>Explore our cities</h1>
        <p className='text-xl'>Choose the city you want, to look for apartments, hostels or flatmates</p>
      <div className='grid grid-cols-4 pt-4 gap-4'>
    {cities.map((eachCity,id)=>(
      <CitiesCard
       key={id}
       {...eachCity}
    />))
      }
      </div>
      </div>
<div className='w-full py-12 bg-[#fafafa]'>
       <div className='w-[80%] mx-auto space-y-2'>
        <h1 className='text-3xl font-semibold'>Featured listings</h1>
        <p className='text-xl'> Experience a shared platform designed to make renting easier</p>
      <div className='grid md:grid-cols-3 grid-cols-2 pt-4 gap-4'>
    {listings.slice(0, 3).map((eachList,id)=>(
      
      <Listingcards
       key={id}
       {...eachList}
    />))
      }
      </div>
      </div>
      </div>

      

      <div className="w-full py-10 bg-white">
  <div className="w-[80%] mx-auto">
    
    <h2 className="text-2xl font-semibold mb-10">
      How it works
    </h2>

   
    <div className="flex gap-10 items-center">

      
      <div className="relative w-1/2 h-[320px]">
        <img
          src={Trapezium}
          alt="Trapezium"
          className="w-full h-full object-contain"
        />

        
        <div className="absolute inset-0 flex items-center px-10">
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Looking for an apartment?
            </h3>

            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-blue-600">✓</span>
                Search for your preferred apartment or hostel
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">✓</span>
                Contact the roommate or agent to close the deal
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">✓</span>
                And you are in!
              </li>
            </ul>

            <Button 
            className="mt-6 w-32 py-2 bg-blue-600 text-white rounded-md text-sm"
              text='Browse Listings'/>
            
          </div>
        </div>
      </div>

    
      <div className="w-1/2">
        <h3 className="text-lg font-semibold mb-4">
          Have a room to list?
        </h3>

        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-2">
            <span className="text-blue-600">✓</span>
            Sign up, complete your profile to begin
          </li>
          <li className="flex items-center gap-2">
            <span className="text-blue-600">✓</span>
            Fill up a form with properties details
          </li>
          <li className="flex items-center gap-2">
            <span className="text-blue-600">✓</span>
            And that’s it! Your potential tenants await you
          </li>
        </ul>

        <Button
        className="mt-6 w-28 py-2 bg-blue-600 text-white rounded-md text-sm"
         text='Post Listing' />
      </div>

    </div>
  </div>
</div>

<section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-2xl font-semibold mb-12">
        Why use Sharelter?
      </h2>

      <div className="grid md:grid-cols-3 gap-10">
{features.map((item, index) => {
  const Icon = item.icon

  return (
    <div key={index}>
      <Icon size={32} className="text-blue-600" />
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </div>
  )
})}
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-6 py-20 bg-[#f5f9fc]">
      <div className="grid md:grid-cols-2 gap-12 items-center w-[85%] mx-auto">
        
        
        <div>
          <img
            src={Pic}
            alt="Happy customer"
            className="rounded-xl w-full object-cover"
          />
        </div>

        
        <div className="flex flex-col gap-6">
          <span className="text-blue-600 text-5xl leading-none">“</span>
          <p className="text-3xl font-medium leading-relaxed">
            I needed to get an apartment within few days and
            Sharelter did not disappoint me.
          </p>

          <span className="text-gray-500 text-sm">
            — Ismail Adeola
          </span>
        </div>

      </div>
    </section>

    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className='w-[90%] mx-auto'>
      <h2 className="text-xl font-semibold mb-10">
        Apartment and hostels for rent
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-6">
        {locations.map((item, idx) => (
          <div key={idx} className="flex flex-col gap-2">
            <span className="font-medium">{item.city}</span>
            <a
              href="#"
              className="text-gray-500 text-sm hover:text-blue-600 transition-colors"
            >
              {item.text}
            </a>
          </div>
        ))}
      </div>
      </div>
    </section>

    <Footer/>

    </div>
  )
}

export default HomePage