import React from 'react'
import Header from '../Common/Header'
import NavBar from '../Common/NavBar'
import Footer from '../Common/Footer'
import { Outlet } from 'react-router-dom'
// import  Home  from '../../pages/Home.jsx'


const UserLayout = () => {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      
    </div>
  )
}

export default UserLayout