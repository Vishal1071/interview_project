import React from 'react'
import Header from './header/header'
import { Outlet } from 'react-router-dom'
import '../index.css'
import Footer from './footer/footer'

const userRoute = () => {
  return (
    <div>
        <Header />
        <main className="main-content">
        <Outlet /> 
        </main>
        <Footer />
      
    </div>
  )
}


export default userRoute
