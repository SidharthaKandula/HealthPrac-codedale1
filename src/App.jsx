import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatInclude from './components/WhatInclude'
import Icon from './components/Icon'
import EveryOne from './components/EveryOne'
import HealthCond from './components/HealthCond'
import ADHD from './components/ADHD'
import Refer from './components/Refer'
import UpScroll from './components/UpScroll.jsx'
import ForYou from './components/ForYou.jsx'
import ScrollSticky from './components/ScrollSticky.jsx'
import Backend from './components/Backend.jsx'
import Last from './components/Last.jsx'
import Background from './components/Background.jsx'
const App = () => {
  return (
    <>
    <div className='bg-[#e6e6e6]'>
      <Navbar/>
      <Hero/>
      <WhatInclude/>
      <Icon/>
      <EveryOne/>
      <HealthCond/>
      <ADHD/>
      <Refer/>
      <UpScroll/>
      <ForYou/>
      <Background/>
      <ScrollSticky/>
      <Backend/>
      <Last/>
    </div>
    </>
  )
}

export default App
