import React from 'react'
import Header from '../header/Header.tsx'
import Footer from '../footer/Footer.tsx'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div>
      <Header/>
      <Outlet/>
      <Footer/>
    </div>
  )
}
