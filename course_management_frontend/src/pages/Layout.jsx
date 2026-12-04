import React from 'react';
import Navcontainer from '../components/navbar/Navcontainer';
import { Outlet } from 'react-router-dom';
import Footer from '../components/footer/Footer';



const Layout = () => {
  return (
    <div>
      <Navcontainer />
      <Outlet />
      <Footer />
    </div>
  )
}

export default Layout
