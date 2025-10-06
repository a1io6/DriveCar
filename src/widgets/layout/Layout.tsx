import React from 'react'
import Header from '../header/Header.tsx'

import { Outlet } from 'react-router-dom'
import { Footer } from '../footer/Footer.tsx'

export default function Layout() {
  return (
    <div>
      <Header/>
      <Outlet/>
      <Footer/>
    </div>
  )
}
