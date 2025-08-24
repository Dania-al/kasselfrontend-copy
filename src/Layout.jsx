import React from 'react'
import NavBar from './Component/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from './Component/Footer'

function Layout() {
  return (
    <div>
        <NavBar/>
        <main>
            <Outlet/>
        </main>
        <Footer/>
    </div>
  )
}

export default Layout