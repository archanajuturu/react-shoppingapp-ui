import React, {useState} from 'react'
import Header from '../components/Header'
import Bannerr from '../components/Bannerr'
import Collections from '../components/Collections'
import Footer from '../components/Footer'

import {Gents ,Ladies} from '../data' 
import WomenCollection from '../components/WomenCollection'
const MainPage = () => {

const [gentsFashion, setGentsFashion] = useState(Gents);

    console.log(Gents);
    
     
  return (
    <div>
        <Header/>
        <Bannerr/> 
        <Collections gentsFashion={gentsFashion} />
        <WomenCollection ladiesFashion={Ladies} />
        <Footer/>
    </div>
  )
}

export default MainPage