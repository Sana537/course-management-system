import React from 'react'
import Logo from './Logo'
import Navbar from './Navbar'

const Navcontainer = () => {
  return (
    <div className="w-full bg-white shadow-md border-b border-gray-100 px-10 py-4 flex items-center justify-between">
      <Logo/>
      <Navbar/>
    </div>
  )
}

export default Navcontainer