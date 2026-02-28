import React, { useContext, useState } from 'react';
import Logo from '../assets/images/Logo.svg';
import Button from './Button';
import { FaUser } from "react-icons/fa";
import { GlobalContext } from '../context/Globalcontext';
import { Link, useNavigate } from 'react-router-dom';
import Login from '../pages/Login';
import InputComponent from './InputComponent';

export const Navbar = ({ showFavourites }) => {
  const { isLoggedIn, logout } = useContext(GlobalContext);
  const [dropdown, setDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setDropdown(false);
    navigate('/');
  };

  return (
    <div className="w-full bg-white shadow-sm">
      <div className="w-[90%] mx-auto flex justify-between items-center h-16">
        
        
        <div className="flex items-center gap-2">
          <Link to="/"><img src={Logo} alt="Logo" className="h-8 w-auto" /></Link>
          <h1 className="text-[#244f8c] text-lg font-bold">Sharelter</h1>
        </div>

        
        <div className="flex gap-6 items-center">

         <Link to="/browseList"> <Button 
          text="Browse Listing"
          className='text-white'/></Link>
          <Button
            text="Post Listing"
            className="border text-[#4183d8] bg-white border-[#2e76d4] px-4 py-2 rounded-lg"
          />

          
          {isLoggedIn && (
           <div>Inbox</div>
          )}

          {isLoggedIn && showFavourites && (
        <div>Favourites</div>
      )}

         
          <div className="relative">
            <FaUser
              size={24}
              className="cursor-pointer"
              onClick={() => setDropdown(!dropdown)}
            />

            {dropdown && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-md z-20">
                
                {!isLoggedIn ? (
                  <div>
                   <Button text='Create Account'
                 onClick={() => navigate('/signup')}
                className="w-full text-left px-4 py-2 hover-[#febcad] bg-white text-black"/>

                <Button text='Log In'
                 onClick={() => navigate('/login')}
                className="w-full text-left px-4 py-2 hover-[#febcad] bg-white text-black"/>
                </div>
                ) : (
                  
                  <div>
                   
                    <Button text='Profile'
                    onClick={() => navigate('')}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 bg-white text-black"
                      />

                  

                    <Button text='My Listing'
                    onClick={() => navigate('')}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 bg-white text-black"
                      />

                    <Button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 bg-white"
                      text='Log out'
                    />
                     
                    
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
export default Navbar


export const SubNavCard = ({title}) => {
  return (
    <div>

     
            <div className='px-8 py-2 border border-1 rounded-lg shadow-md'>
               {title}
            </div>
           
           
       
    </div>
  )
}


