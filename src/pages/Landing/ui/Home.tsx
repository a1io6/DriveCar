import React from 'react'
import Arguments from './arguments/Arguments'
import Reviews from './reviews/Reviews'
import Banner from './banner/banner'
import Serviced from './services/Serviced'
import Catalog from './catalog/Catalog'
// import Catalog from './catalog/catalog'

export default function Home() {
  return (
    <div>
      <Banner/>
      <Serviced/>
      <Catalog/>
      <Arguments/>
      <Reviews/>
    </div>
  )
}
