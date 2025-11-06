import React from 'react'
import {Header} from './components/Header'
import { Main } from './components/Main'
import {VenuSection} from './components/VenuSection'
import { WedCategories } from './components/WedCategories'
import { InHouseServices } from './components/InhouseServices'
import { WeddingStories } from './components/WeedingStories'
import { GallarySection } from './components/GallarySection'
import { FeaturesSection } from './components/FeaturesSection'
import { Footer } from './components/Footer'

function App() {
  return (
    <div>
      <Header/>
      <Main/>
      <VenuSection/>
      <WedCategories/>
      <InHouseServices/>
      <WeddingStories/>
      <GallarySection/>
      <FeaturesSection/>
      <Footer/>
    </div>
  )
}

export default App