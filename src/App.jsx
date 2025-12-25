import React from 'react'
import Card from './component/Card'
import {profilesData} from './component/CardData'

const App = () => {
  return (
    <div className='w-full bg-gray-800 p-5 flex gap-10 flex-wrap justify-center items-center'>
     {profilesData.map(function(elem ,index){
      return <Card {...elem} key={index}/>
     })}
    </div>
  )
}

export default App
