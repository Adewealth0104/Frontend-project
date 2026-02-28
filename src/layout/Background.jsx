import React, { Children } from 'react'
import bgSignup from '../assets/images/bgSignup.svg'

const Background = ({children}) => {
  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed"
          style={{ backgroundImage: `url(${bgSignup})` }}
        >
            {children}
        </div>
  )
}

export default Background